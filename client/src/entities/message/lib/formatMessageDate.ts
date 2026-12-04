const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatMessageDate(date: string) {
  return formatter.format(new Date(date));
}

const GAP = 60 * 60 * 1000;

export function isNewBlock(current: string, previous: string | undefined) {
  if (!previous) return true;
  return new Date(current).getTime() - new Date(previous).getTime() > GAP;
}
