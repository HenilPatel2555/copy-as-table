import { ITableStyle } from "./tableStyle";

// Inline styles, because email clients drop CSS classes.
const CELL_STYLE = "border:1px solid #D1D1D1;padding:8px;";
const STRIPE_STYLE = "background-color:#F5F5F5;";

// Tells Excel to keep the cell as text (keeps 007, stops 1-2 becoming a date).
const EXCEL_TEXT_STYLE = "mso-number-format:'\\@';";

const NUMBER_PATTERN = /^[-+]?\d[\d,]*(\.\d+)?%?$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;") // must run first
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isNumber(value: string): boolean {
  const text = value.trim();
  const isCode = /^0\d/.test(text); // e.g. 007
  return NUMBER_PATTERN.test(text) && !isCode;
}

// A column is numeric only if every non-empty cell is a number.
function findNumberColumns(headers: string[], rows: string[][]): boolean[] {
  return headers.map((_, columnIndex) => {
    const values = rows
      .map((row) => row[columnIndex] ?? "")
      .filter((value) => value.trim() !== "");
    return values.length > 0 && values.every(isNumber);
  });
}

export function buildHtmlTable(
  headers: string[],
  rows: string[][],
  style: ITableStyle
): string {
  const headerStyle =
    `background-color:${style.headerColor};color:${style.headerTextColor};` +
    "border:1px solid #D1D1D1;padding:8px;";
  const isNumberColumn = findNumberColumns(headers, rows);
  const align = (columnIndex: number) =>
    isNumberColumn[columnIndex] ? "text-align:right;" : "text-align:left;";

  const headerCells = headers
    .map(
      (header, columnIndex) =>
        `<th style="${headerStyle}${align(columnIndex)}">${escapeHtml(header)}</th>`
    )
    .join("");

  const bodyRows = rows
    .map((row, rowIndex) => {
      const stripe = style.showStripes && rowIndex % 2 === 1 ? STRIPE_STYLE : "";
      const cells = row
        .map((value, columnIndex) => {
          const excel = isNumberColumn[columnIndex] ? "" : EXCEL_TEXT_STYLE;
          const cellStyle = stripe + CELL_STYLE + align(columnIndex) + excel;
          return `<td style="${cellStyle}">${escapeHtml(value)}</td>`;
        })
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");

  return (
    `<table style="border-collapse:collapse;font-family:Segoe UI,Arial,sans-serif;font-size:14px;">` +
    `<tr>${headerCells}</tr>${bodyRows}</table>`
  );
}

export function buildTextTable(headers: string[], rows: string[][]): string {
  const clean = (value: string) => value.replace(/[\t\r\n]+/g, " ");
  return [headers, ...rows]
    .map((row) => row.map(clean).join("\t"))
    .join("\n");
}