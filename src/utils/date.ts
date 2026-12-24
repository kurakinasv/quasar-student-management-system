/** ГГГГ-ММ-ДД → ДД.ММ.ГГГГ. Без new Date(): дата без времени парсится как UTC и может сдвинуться на день */
export function formatDay(value: string) {
  return value.split('-').reverse().join('.');
}
