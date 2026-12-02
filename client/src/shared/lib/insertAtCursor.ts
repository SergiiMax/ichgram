export function insertAtCursor(field: HTMLInputElement | HTMLTextAreaElement, text: string) {
  const start = field.selectionStart ?? field.value.length;
  const end = field.selectionEnd ?? field.value.length;
  return {
    value: field.value.slice(0, start) + text + field.value.slice(end),
    cursor: start + text.length,
  };
}
