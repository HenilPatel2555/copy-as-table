// Same pattern letters as Power Fx Text() and Excel, e.g. "dd/MM/yyyy".
// Text inside single quotes is kept as it is, e.g. "dd MMM yyyy 'week'".
const TOKEN_PATTERN = /'[^']*'|yyyy|yy|MMMM|MMM|MM|M|dddd|ddd|dd|d/g;

const pad = (value: number) => String(value).padStart(2, "0");

// Month and day names follow the user's browser language.
const monthName = (date: Date, style: "long" | "short") =>
  new Intl.DateTimeFormat(undefined, { month: style }).format(date);
const dayName = (date: Date, style: "long" | "short") =>
  new Intl.DateTimeFormat(undefined, { weekday: style }).format(date);

export function formatDate(date: Date, pattern: string): string {
  if (isNaN(date.getTime())) {
    return "";
  }

  const parts: Record<string, string> = {
    yyyy: String(date.getFullYear()),
    yy: String(date.getFullYear()).slice(-2),
    MMMM: monthName(date, "long"),
    MMM: monthName(date, "short"),
    MM: pad(date.getMonth() + 1),
    M: String(date.getMonth() + 1),
    dddd: dayName(date, "long"),
    ddd: dayName(date, "short"),
    dd: pad(date.getDate()),
    d: String(date.getDate()),
  };

  return pattern.replace(TOKEN_PATTERN, (token) =>
    token.startsWith("'") ? token.slice(1, -1) : parts[token]
  );
}