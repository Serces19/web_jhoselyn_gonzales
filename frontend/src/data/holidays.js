// Feriados nacionales de Bolivia. Espejo de infrastructure/lambda_api/holidays_bo.py
// (tests/test_holidays.py comprueba que ambos coinciden). La API es quien valida.

// Año: [sin suspensión por decreto, añadidos o trasladados por decreto] en MM-DD
const DECREES = {
  2026: [['01-22'], ['01-23', '06-05', '08-07']], // DS 5521
};

function easter(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 19 * l) / 433);
  const month = Math.floor((h + l - 7 * m + 90) / 25);
  return new Date(Date.UTC(year, month - 1, (h + l - 7 * m + 33 * month + 19) % 32));
}

const iso = (date, offset = 0) => new Date(date.getTime() + offset * 86400000).toISOString().slice(0, 10);

export function holidays(year) {
  const days = new Set([-48, -47, -2, 60].map(n => iso(easter(year), n)));
  days.add(`${year}-11-02`);
  for (const [month, day] of [[1, 1], [1, 22], [5, 1], [6, 21], [8, 6], [12, 25]]) {
    const date = new Date(Date.UTC(year, month - 1, day));
    days.add(iso(date));
    if (date.getUTCDay() === 0) days.add(iso(date, 1)); // domingo: también el lunes
  }
  const [removed, added] = DECREES[year] || [[], []];
  removed.forEach(day => days.delete(`${year}-${day}`));
  added.forEach(day => days.add(`${year}-${day}`));
  return days;
}

export const isHoliday = key => holidays(Number(key.slice(0, 4))).has(key);
