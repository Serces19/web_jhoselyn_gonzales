import json
import shutil
import subprocess
from datetime import date
from pathlib import Path

import pytest

from test_e0 import invoke, reservation

ROOT = Path(__file__).resolve().parents[1]


def test_official_calendar(api):
    from holidays_bo import holidays
    assert sorted(d.strftime('%m-%d') for d in holidays(2026)) == [
        '01-01', '01-23', '02-16', '02-17', '04-03', '05-01', '06-04', '06-05',
        '06-21', '06-22', '08-06', '08-07', '11-02', '12-25']
    assert {date(2027, 2, 8), date(2027, 2, 9), date(2027, 3, 26), date(2027, 5, 27), date(2027, 1, 22)} <= holidays(2027)
    assert date(2028, 1, 23) not in holidays(2028)  # 22/01/2028 es sábado: sin traslado
    assert date(2023, 1, 2) in holidays(2023)  # 01/01/2023 fue domingo


@pytest.mark.skipif(not shutil.which('node'), reason='node no disponible')
def test_frontend_mirror_matches(api):
    from holidays_bo import holidays
    module = (ROOT / 'frontend/src/data/holidays.js').as_uri()
    script = f"import({json.dumps(module)}).then(m=>console.log(JSON.stringify(Array.from({{length:25}},(_,i)=>[...m.holidays(2023+i)].sort()))))"
    out = subprocess.run(['node', '-e', script], capture_output=True, text=True, check=True).stdout
    assert json.loads(out) == [sorted(d.isoformat() for d in holidays(y)) for y in range(2023, 2048)]


@pytest.mark.parametrize('day', ['2099-01-01', '2099-12-25'])
def test_holiday_cannot_be_booked(api, day):
    assert invoke(api, 'GET', '/api/availability', query={'date': day})[1]['available_times'] == []
    status, body = invoke(api, 'POST', '/api/appointments', {**reservation(), 'date': day})
    assert (status, body['code']) == (422, 'HOLIDAY_CLOSED')
