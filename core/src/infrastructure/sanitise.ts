/**
 * Defence-in-depth helpers. Validation (domain layer) is the primary gate;
 * these functions make stored/rendered text safe even if a caller forgets.
 */

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitiseText(input: string, maxLength = 500): string {
  return input.replace(CONTROL_CHARS, "").trim().slice(0, maxLength);
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}
