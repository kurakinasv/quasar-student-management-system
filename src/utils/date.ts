import { date } from 'quasar';

/** ГГГГ-ММ-ДД → ДД.ММ.ГГГГ. Без new Date(): дата без времени парсится как UTC и может сдвинуться на день */
export function formatDay(value: string) {
  return value.split('-').reverse().join('.');
}

/** Проверяет формат ГГГГ-ММ-ДД и что такой день есть в календаре */
export function isValidDay(value: string) {
  return date.formatDate(date.extractDate(value, 'YYYY-MM-DD'), 'YYYY-MM-DD') === value;
}
