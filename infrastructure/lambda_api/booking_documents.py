"""Private consultation attachments; no public document read route."""
import os
import re
import uuid
from urllib.parse import quote
import boto3
from botocore.config import Config
from botocore.exceptions import ClientError
from contracts import ApiError, text

TYPES = {'pdf': 'application/pdf', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png'}
MAX_SIZE = 5 * 1024 * 1024


def bucket():
    value = os.getenv('BOOKING_DOCUMENTS_BUCKET')
    if not value:
        raise ApiError(503, 'DOCUMENTS_NOT_CONFIGURED', 'La carga de documentos no está disponible. Puedes reservar sin adjuntos y coordinar su envío con el despacho.')
    return value


def manifest(body, appointment_id):
    documents = body.get('documents', [])
    if not isinstance(documents, list) or len(documents) > 3:
        raise ApiError(422, 'INVALID_DOCUMENTS', 'Se permiten hasta 3 documentos PDF, JPG o PNG')
    result = []
    for document in documents:
        if not isinstance(document, dict):
            raise ApiError(422, 'INVALID_DOCUMENTS', 'Documento inválido')
        name = text(document, 'name', 180, True)
        extension = name.rsplit('.', 1)[-1].lower()
        size = document.get('size')
        if extension not in TYPES or document.get('content_type') != TYPES[extension] or re.search(r'[/\\\x00-\x1f\x7f]', name):
            raise ApiError(422, 'INVALID_DOCUMENT_TYPE', 'Adjunta únicamente PDF, JPG o PNG')
        if isinstance(size, bool) or not isinstance(size, int) or not 1 <= size <= MAX_SIZE:
            raise ApiError(422, 'INVALID_DOCUMENT_SIZE', 'Cada documento debe pesar entre 1 byte y 5 MB')
        result.append({'name': name, 'size': size, 'content_type': TYPES[extension], 'key': f'appointments/{appointment_id}/{uuid.uuid4()}.{extension}'})
    if result:
        bucket()  # Fail before committing a reservation if storage is unavailable.
    return result


def s3():
    return boto3.client('s3', config=Config(signature_version='s3v4'))


def with_uploads(result):
    documents = result.get('documents', [])
    if not documents:
        return result
    client = s3()
    uploads = []
    for document in documents:
        fields = {'Content-Type': document['content_type'], 'Content-Disposition': 'attachment'}
        uploads.append(client.generate_presigned_post(
            Bucket=bucket(), Key=document['key'], Fields=fields,
            Conditions=[{'Content-Type': fields['Content-Type']}, {'Content-Disposition': 'attachment'}, ['content-length-range', int(document['size']), int(document['size'])]],
            ExpiresIn=300))
    return {**result, 'uploads': uploads}


def downloads(appointment):
    client = s3()
    result = []
    for document in appointment.get('documents', []):
        try:
            head = client.head_object(Bucket=bucket(), Key=document['key'])
        except ClientError as exc:
            if exc.response['Error']['Code'] in ('404', 'NoSuchKey'):
                result.append({'name': document['name'], 'status': 'NOT_UPLOADED'})
                continue
            raise
        # A declared MIME type alone does not establish the format of an upload.
        content = client.get_object(Bucket=bucket(), Key=document['key'], Range='bytes=0-7')['Body'].read()
        signature = {'application/pdf': content.startswith(b'%PDF-'), 'image/jpeg': content.startswith(b'\xff\xd8\xff'), 'image/png': content.startswith(b'\x89PNG\r\n\x1a\n')}[document['content_type']]
        if head['ContentLength'] != int(document['size']) or head['ContentType'] != document['content_type'] or not signature:
            result.append({'name': document['name'], 'status': 'INVALID_FILE'})
            continue
        result.append({'name': document['name'], 'status': 'UPLOADED', 'url': client.generate_presigned_url('get_object', Params={
            'Bucket': bucket(), 'Key': document['key'], 'ResponseContentDisposition': "attachment; filename*=UTF-8''" + quote(document['name'], safe=''),
            'ResponseContentType': 'application/octet-stream'}, ExpiresIn=300)})
    return {'documents': result}
