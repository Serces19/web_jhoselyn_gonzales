"""Deploy the reviewed production Terraform plan; keep backups out of Git."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.request
import zipfile
import boto3

ROOT = Path(__file__).resolve().parents[2]
TF = ROOT / '.tools/terraform/terraform.exe'
INFRA = ROOT / 'infrastructure'
BACKUP = ROOT / '.local-backups/public-site-release-20261022'
ENV = {**os.environ, 'AWS_PROFILE': 'Administrador', 'AWS_EC2_METADATA_DISABLED': 'true'}
sys.stdout.reconfigure(encoding='utf-8')


def terraform(*args):
    result = subprocess.run([str(TF), *args], cwd=INFRA, env=ENV, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=900)
    if result.returncode:
        print(result.stderr[-2000:])
        raise SystemExit(result.returncode)
    return result.stdout


def review():
    plan = json.loads(terraform('show', '-json', 'e0.tfplan'))
    changes = [r for r in plan['resource_changes'] if r['change']['actions'] not in (['no-op'], ['read'])]
    if any('delete' in r['change']['actions'] for r in changes):
        raise SystemExit('Refusing deletion/replacement plan')
    allowed = {'aws_apigatewayv2_route.options', 'aws_apigatewayv2_route.admin_options', 'aws_lambda_function.api_handler',
               'aws_iam_role_policy.booking_documents', 'aws_s3_bucket.booking_documents',
               'aws_s3_bucket_cors_configuration.booking_documents', 'aws_s3_bucket_policy.booking_documents_tls',
               'aws_s3_bucket_public_access_block.booking_documents', 'aws_s3_bucket_server_side_encryption_configuration.booking_documents'}
    for r in changes:
        if r['address'].startswith('aws_lambda_function.despacho['):
            before, after = r['change']['before'], r['change']['after']
            changed = {k for k in set(before) | set(after) if before.get(k) != after.get(k)}
            if changed - {'source_code_hash', 'last_modified'}:
                raise SystemExit('Unexpected private Lambda configuration change')
        elif r['address'] not in allowed:
            raise SystemExit('Unexpected change: ' + r['address'])
    variables = plan['variables']
    assert variables['booking_ready']['value'] is True
    assert variables['chat_ai_enabled']['value'] is False
    assert variables['admin_mfa_mode']['value'] == 'OPTIONAL'
    print(json.dumps({'changes': [{'address': r['address'], 'actions': r['change']['actions']} for r in changes], 'destructions': 0}, indent=2))
    return changes


def backup():
    BACKUP.mkdir(exist_ok=True, parents=True)
    state_path = BACKUP / 'terraform-state.json'
    if not state_path.exists():
        state_path.write_text(terraform('state', 'pull'), encoding='utf-8')
    session = boto3.Session(profile_name='Administrador', region_name='us-east-1')
    client = session.client('lambda')
    state = json.loads(state_path.read_text(encoding='utf-8'))
    functions = []
    for resource in state['resources']:
        if resource['type'] == 'aws_lambda_function':
            for instance in resource['instances']:
                functions.append(instance['attributes']['function_name'])
    for name in functions:
        archive = BACKUP / (name + '.zip')
        if not archive.exists():
            response = client.get_function(FunctionName=name)
            archive.write_bytes(urllib.request.urlopen(response['Code']['Location'], timeout=30).read())
        if name != 'jhoselyn_web_api':
            # Archive metadata may change the hash: compare every source file.
            with zipfile.ZipFile(archive) as deployed:
                differences = []
                for member in deployed.namelist():
                    if member.endswith('.py'):
                        local = INFRA / ('lambda_api' if member in {'security.py', 'contracts.py'} else 'lambda_despacho') / member
                        content = local.read_bytes().replace(b'\r\n', b'\n') if local.exists() else b''
                        if member == 'security.py':
                            content = content.replace(b"    private = private or bool(re.fullmatch(r'/api/appointments/[^/]+/documents', normalized))\n", b'')
                        if not local.exists() or deployed.read(member).replace(b'\r\n', b'\n') != content:
                            differences.append(member)
                if differences:
                    raise SystemExit('Private Lambda source differs: ' + ', '.join(differences))
    jobs = session.client('amplify').list_jobs(appId='d2caobufsyec5z', branchName='main', maxResults=1)['jobSummaries']
    (BACKUP / 'frontend-before.json').write_text(json.dumps({k: jobs[0][k] for k in ['jobId', 'status', 'commitId']}, indent=2), encoding='utf-8')
    print(json.dumps({'backup': str(BACKUP), 'lambda_count': len(functions), 'private_source_matches_except_reviewed_shared_security': True}))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['review', 'backup', 'apply'])
    args = parser.parse_args()
    if args.action == 'backup':
        backup()
    elif args.action == 'review':
        review()
    else:
        review()
        if not (BACKUP / 'terraform-state.json').exists():
            raise SystemExit('Backup required')
        output = terraform('apply', '-input=false', '-no-color', 'e0.tfplan')
        (BACKUP / 'apply.log').write_text(output, encoding='utf-8')
        print(output[-2500:])


if __name__ == '__main__':
    main()
