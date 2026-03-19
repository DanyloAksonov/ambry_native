export function formatDate(
  date: Date | string | number,
  locale = 'en-US',
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  },
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

export function formatCurrency(
  amount: number,
  currency = 'USD',
  locale = 'en-US',
): string {
  return new Intl.NumberFormat(locale, {style: 'currency', currency}).format(
    amount,
  );
}

export function capitalize(value: string): string {
  if (!value) {return '';}
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export function truncate(value: string, maxLength: number): string {
  if (value.length <= maxLength) {return value;}
  return `${value.slice(0, maxLength - 1)}…`;
}
