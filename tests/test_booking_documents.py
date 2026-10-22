import base64
import json
import boto3
from test_e0 import invoke, reservation


def document(**changes):
    return {'name': 'consulta.pdf', 'size': 12, 'content_type': 'application/pdf', **changes}


def configure(monkeypatch):
    monkeypatch.setenv('BOOKING_DOCUMENTS_BUCKET', 'offline-consultation')
    boto3.client('s3').create_bucket(Bucket='offline-consultation')


def test_required_reason_and_closed_weekends(api):
    assert invoke(api, 'POST', '/api/appointments', {**reservation(), 'reason': '  '})[0] == 422
    for date in ['2099-10-17', '2099-10-18']:
        assert invoke(api, 'GET', '/api/availability', query={'date': date})[1]['available_times'] == []
        assert invoke(api, 'POST', '/api/appointments', {**reservation(), 'date': date})[0] == 422


def test_documents_not_configured_does_not_reserve(api, monkeypatch):
    monkeypatch.delenv('BOOKING_DOCUMENTS_BUCKET', raising=False)
    assert invoke(api, 'POST', '/api/appointments', {**reservation(), 'documents': [document()]})[0] == 503
    assert api[1].Table('Appointments').scan()['Count'] == 0
    assert api[1].Table('BookingSlots').scan()['Count'] == 0


def test_invalid_documents_do_not_reserve(api, monkeypatch):
    configure(monkeypatch)
    for docs in [[document()] * 4, [document(name='../consulta.pdf')], [document(size=5242881)], [document(size=True)], [document(name='consulta.exe')], [document(content_type='image/png')]]:
        assert invoke(api, 'POST', '/api/appointments', {**reservation(), 'documents': docs})[0] == 422
    assert api[1].Table('Appointments').scan()['Count'] == 0


def test_private_download_and_idempotent_upload_retry(api, monkeypatch):
    configure(monkeypatch)
    body = {**reservation(), 'documents': [document()]}
    status, row = invoke(api, 'POST', '/api/appointments', body)
    assert status == 201
    fields = row['uploads'][0]['fields']
    policy = json.loads(base64.b64decode(fields['policy']))
    assert ['content-length-range', 12, 12] in policy['conditions']
    assert {'Content-Type': 'application/pdf'} in policy['conditions']
    replay = invoke(api, 'POST', '/api/appointments', body)[1]
    assert replay['appointment_id'] == row['appointment_id']
    assert replay['documents'] == row['documents']
    assert api[1].Table('Appointments').scan()['Count'] == 1
    path = '/api/admin/appointments/' + row['appointment_id'] + '/documents'
    assert invoke(api, 'GET', path)[0] == 401
    assert invoke(api, 'GET', path, admin=True)[1]['documents'][0]['status'] == 'NOT_UPLOADED'
    key = row['documents'][0]['key']
    s3 = boto3.client('s3')
    s3.put_object(Bucket='offline-consultation', Key=key, Body=b'%PDF-1.7test', ContentType='application/pdf')
    result = invoke(api, 'GET', path, admin=True)[1]['documents'][0]
    assert result['status'] == 'UPLOADED' and 'url' in result
    s3.put_object(Bucket='offline-consultation', Key=key, Body=b'invalid file', ContentType='application/pdf')
    result = invoke(api, 'GET', path, admin=True)[1]['documents'][0]
    assert result['status'] == 'INVALID_FILE' and 'url' not in result
