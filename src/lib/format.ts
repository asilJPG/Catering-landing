/** 1234567 -> «1 234 567» (неразрывные пробелы, одинаково на сервере и в браузере). */
export function formatNumber(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPrice(value: number): string {
  return `${formatNumber(value)} сўм`;
}
