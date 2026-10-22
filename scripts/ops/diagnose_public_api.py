"""Read-only production diagnostics. Print no client records, credentials or logs."""
import collections
import argparse
import json
import time
import urllib.error
import urllib.request
from pathlib import Path
import boto3

API = 'https://x4konjc6z6.execute-api.us-east-1.amazonaws.com'
ORIGIN = 'https://main.d2caobufsyec5z.amplifyapp.com'
ROOT = Path(__file__).resolve().parents[2]


def request(method, path, origin, body=None, preflight=False):
    headers = {'Origin': origin}
    if preflight:
        headers.update({'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type,idempotency-key'})
    if body is not None:
        headers.update({'Content-Type': 'application/json', 'Idempotency-Key': 'diagnostic-invalid-no-write'})
    req = urllib.request.Request(API + path, data=body, method=method, headers=headers)
    try:
        res = urllib.request.urlopen(req, timeout=20)
    except urllib.error.HTTPError as exc:
        res = exc
    payload = res.read()
    data = json.loads(payload) if payload else {}
    return {'method': method, 'path': path, 'origin': origin, 'status': res.status,
            'allow_origin': res.headers.get('Access-Control-Allow-Origin'),
            'allow_headers': res.headers.get('Access-Control-Allow-Headers'),
            'code': data.get('code'), 'request_id': data.get('request_id')}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--verify', action='store_true')
    args = parser.parse_args()
    session = boto3.Session(profile_name='Administrador', region_name='us-east-1')
    config = session.client('lambda').get_function_configuration(FunctionName='jhoselyn_web_api')
    env = config['Environment']['Variables']
    branch = session.client('amplify').get_branch(appId='d2caobufsyec5z', branchName='main')['branch']
    app = session.client('amplify').get_app(appId='d2caobufsyec5z')['app']
    frontend_env = {**app.get('environmentVariables', {}), **branch.get('environmentVariables', {})}
    report = {'lambda': {'status': config['LastUpdateStatus'], 'handler': config['Handler'],
                        'booking_ready': env.get('BOOKING_READY'), 'documents_configured': bool(env.get('BOOKING_DOCUMENTS_BUCKET'))},
              'frontend': {'api_endpoint': frontend_env.get('VITE_API_ENDPOINT'), 'auto_build': branch.get('enableAutoBuild')},
              'http': [request('GET', '/api/availability?date=2026-10-23', ORIGIN),
                       request('OPTIONS', '/api/appointments', ORIGIN, preflight=True),
                       request('OPTIONS', '/api/probono', ORIGIN, preflight=True),
                       request('OPTIONS', '/api/admin/appointments', ORIGIN, preflight=True),
                       request('OPTIONS', '/api/appointments', 'http://127.0.0.1:5174', preflight=True),
                       request('GET', '/api/admin/appointments', ORIGIN),
                       # Missing mandatory fields: contracts reject BEFORE persistence.
                       request('POST', '/api/appointments', ORIGIN, body=b'{}')]}
    logs = session.client('logs')
    counts = collections.Counter()
    token = None
    pages = 0
    while pages < 20:
        kwargs = {'logGroupName': '/aws/lambda/jhoselyn_web_api', 'startTime': int((time.time() - 7 * 86400) * 1000), 'filterPattern': 'code', 'limit': 100}
        if token:
            kwargs['nextToken'] = token
        page = logs.filter_log_events(**kwargs)
        for event in page.get('events', []):
            try:
                counts[json.loads(event['message']).get('code', 'unknown')] += 1
            except ValueError:
                counts['non_json'] += 1
        pages += 1
        new_token = page.get('nextToken')
        if not new_token or new_token == token:
            token = None
            break
        token = new_token
    report['errors_last_7_days'] = {'codes': dict(counts), 'pages': pages, 'truncated': bool(token)}
    if args.verify:
        preflights = [r for r in report['http'] if r['method'] == 'OPTIONS' and r['origin'] == ORIGIN]
        report['verified'] = (all(r['status'] == 204 and r['allow_origin'] == ORIGIN and 'idempotency-key' in (r['allow_headers'] or '') for r in preflights)
                              and report['http'][0]['status'] == 200
                              and report['http'][-2]['status'] == 401
                              and report['http'][-1]['status'] == 422
                              and env.get('BOOKING_READY') == 'true'
                              and bool(env.get('BOOKING_DOCUMENTS_BUCKET')))
    path = ROOT / '.local-backups' / ('public-api-after.json' if args.verify else 'public-api-diagnostic.json')
    path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(report, indent=2), encoding='utf-8')
    print(json.dumps(report, indent=2))
    if args.verify and not report['verified']:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
