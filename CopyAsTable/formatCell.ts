// Person columns use DisplayName, choice and lookup columns use Value.
const NAME_FIELDS = ["DisplayName", "Value"];

function pickName(item: unknown): string {
  if (typeof item === "string" || typeof item === "number") {
    return String(item);
  }
  if (typeof item !== "object" || item === null) {
    return "";
  }

  const data = item as Record<string, unknown>;
  for (const field of NAME_FIELDS) {
    const value = data[field];
    if (typeof value === "string" || typeof value === "number") {
      return String(value);
    }
  }
  return "";
}

function stripHtml(text: string): string {
  const page = new DOMParser().parseFromString(text, "text/html");
  return (page.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

export function formatCell(rawText: string): string {
  const text = rawText.trim();

  // Rich text column
  if (/^<[a-z]/i.test(text)) {
    return stripHtml(text);
  }

  // Person, choice and lookup columns arrive as JSON
  if (!text.startsWith("{") && !text.startsWith("[")) {
    return rawText;
  }

  try {
    const parsed: unknown = JSON.parse(text);
    const items = Array.isArray(parsed) ? parsed : [parsed];
    return items.map(pickName).filter((name) => name !== "").join("; ");
  } catch {
    // Not JSON after all, e.g. "[Draft] Plan"
    return rawText;
  }
}