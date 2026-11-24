const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-03" → "Mar 2024". Leaves anything else untouched. */
export function formatMonth(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : value;
}

export function formatDateRange(start: string, end: string, ongoing = false): string {
  const from = formatMonth(start);
  const to = ongoing ? "Present" : formatMonth(end);
  if (from && to) return `${from} – ${to}`;
  return from || to;
}

/** Split a description into bullet lines, dropping leading "-", "*" or "•". */
export function toBullets(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);
}

/** "https://www.linkedin.com/in/jane/" → "linkedin.com/in/jane" */
export function prettyUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function joinNonEmpty(parts: (string | undefined)[], separator: string): string {
  return parts.filter((part) => part && part.trim()).join(separator);
}
