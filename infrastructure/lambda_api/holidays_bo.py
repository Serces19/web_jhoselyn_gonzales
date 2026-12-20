"""Feriados nacionales de Bolivia (no reservables). Espejo: frontend/src/data/holidays.js.

DS 2750 (2016), modificado por DS 5019 (2023): calendario permanente y traslado al lunes
de lo que cae en domingo. Los decretos anuales (p. ej. DS 5521 para 2026) van en DECREES.
"""
from datetime import date, timedelta

# Año: (feriados que el decreto deja sin suspensión, feriados que añade o traslada)
DECREES = {
    2026: ({date(2026, 1, 22)}, {date(2026, 1, 23), date(2026, 6, 5), date(2026, 8, 7)}),
}


def easter(year):
    a, (b, c) = year % 19, divmod(year, 100)
    d, e = divmod(b, 4)
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 19 * l) // 433
    month = (h + l - 7 * m + 90) // 25
    return date(year, month, (h + l - 7 * m + 33 * month + 19) % 32)


def holidays(year):
    movable = {easter(year) + timedelta(days=n) for n in (-48, -47, -2, 60)}
    fixed = {date(year, m, d) for m, d in ((1, 1), (1, 22), (5, 1), (6, 21), (8, 6), (12, 25))}
    monday = {day + timedelta(days=1) for day in fixed if day.weekday() == 6}
    days = movable | fixed | monday | {date(year, 11, 2)}
    removed, added = DECREES.get(year, (set(), set()))
    return (days - removed) | added


def is_holiday(day):
    return day in holidays(day.year)
