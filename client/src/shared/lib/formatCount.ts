const formatter = new Intl.NumberFormat('ru-RU');

export function formatCount(value: number) {
  return formatter.format(value);
}
