// Lesson 4: the maker's design settings, made safe.

export interface ITableStyle {
  headerColor: string;
  headerTextColor: string;
  showStripes: boolean;
}

export const DEFAULT_HEADER_COLOR = "#0F6CBD";

// Only colors like #0F6CBD or #FFF are allowed.
const HEX_COLOR_PATTERN = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

// Gives back a safe color. Bad text gets the default blue.
export function safeColor(value: string | null | undefined): string {
  const color = (value ?? "").trim();
  return HEX_COLOR_PATTERN.test(color) ? color : DEFAULT_HEADER_COLOR;
}

// Light background: black text. Dark background: white text.
export function readableTextColor(hexColor: string): string {
  let hex = hexColor.slice(1);
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((letter) => letter + letter)
      .join("");
  }

  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);

  // How bright the color looks to people, from 0 to 255.
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000;
  return brightness > 150 ? "#000000" : "#FFFFFF";
}

// Makes the full style from the maker's settings.
export function makeTableStyle(
  headerColor: string | null | undefined,
  showStripes: boolean | null | undefined
): ITableStyle {
  const color = safeColor(headerColor);
  return {
    headerColor: color,
    headerTextColor: readableTextColor(color),
    showStripes: showStripes ?? true,
  };
}