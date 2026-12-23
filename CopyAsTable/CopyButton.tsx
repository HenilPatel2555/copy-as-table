import * as React from "react";
import { copyTable } from "./copyTable";
import { buildHtmlTable, buildTextTable } from "./buildTable";
import { formatCell } from "./formatCell";
import { formatDate } from "./formatDate";
import { ITableStyle } from "./tableStyle";

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;
type Row = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;

type CopyStatus =
  | "idle"
  | "copying"
  | "success"
  | "partial"
  | "empty"
  | "error";

const MESSAGE_TIME_MS = 3000;

// {count} and {rows} are replaced when the message is shown.
const STATUS_TEXT: Record<CopyStatus, string> = {
  idle: "",
  copying: "",
  success: "Copied {count} {rows}!",
  partial: "Copied the first {count} rows only. The list has more.",
  empty: "No rows to copy",
  error: "Copy failed. Please try again.",
};

const STATUS_COLOR: Record<CopyStatus, string> = {
  idle: "inherit",
  copying: "inherit",
  success: "#107C10",
  partial: "#BC4B09",
  empty: "#605E5C",
  error: "#C50F1F",
};

interface ICopyButtonProps {
  dataset: DataSet;
  buttonText: string;
  tableStyle: ITableStyle;
  dateFormat: string;
}

function readCell(record: Row, column: Column, dateFormat: string): string {
  if (dateFormat) {
    const value = record.getValue(column.name);
    const isDateColumn = column.dataType.startsWith("DateAndTime");
    const date =
      value instanceof Date
        ? value
        : isDateColumn && typeof value === "string" && value
          ? new Date(value)
          : null;
    if (date && !isNaN(date.getTime())) {
      return formatDate(date, dateFormat);
    }
  }
  return formatCell(record.getFormattedValue(column.name) ?? "");
}

function readTable(
  dataset: DataSet,
  dateFormat: string
): { headers: string[]; rows: string[][] } {
  const columns = dataset.columns
    .filter((column) => !column.isHidden)
    .sort((a, b) => a.order - b.order);

  const headers = columns.map((column) => column.displayName);

  const rows = dataset.sortedRecordIds.map((id) => {
    const record = dataset.records[id];
    return columns.map((column) => readCell(record, column, dateFormat));
  });

  return { headers, rows };
}

export const CopyButton: React.FC<ICopyButtonProps> = ({
  dataset,
  buttonText,
  tableStyle,
  dateFormat,
}) => {
  const [status, setStatus] = React.useState<CopyStatus>("idle");
  const [copiedCount, setCopiedCount] = React.useState(0);

  // Hide the message after a few seconds.
  React.useEffect(() => {
    if (status === "idle" || status === "copying") {
      return;
    }
    const timer = window.setTimeout(() => setStatus("idle"), MESSAGE_TIME_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleClick = async () => {
    setStatus("copying");

    try {
      const { headers, rows } = readTable(dataset, dateFormat);

      if (rows.length === 0) {
        setStatus("empty");
        return;
      }

      const html = buildHtmlTable(headers, rows, tableStyle);
      const text = buildTextTable(headers, rows);
      const isCopied = await copyTable(html, text);

      setCopiedCount(rows.length);

      if (!isCopied) {
        setStatus("error");
      } else if (dataset.paging.hasNextPage) {
        // The source has more rows than we loaded.
        setStatus("partial");
      } else {
        setStatus("success");
      }
    } catch (error) {
      console.error("Copy as Table failed:", error);
      setStatus("error");
    }
  };

  const isBusy = dataset.loading || status === "copying";
  const message = STATUS_TEXT[status]
    .replace("{count}", String(copiedCount))
    .replace("{rows}", copiedCount === 1 ? "row" : "rows");

  return (
    <div>
      <button type="button" disabled={isBusy} onClick={() => void handleClick()}>
        {status === "copying" ? "Copying..." : buttonText}
      </button>
      <span
        role="status"
        aria-live="polite"
        style={{ marginLeft: 8, color: STATUS_COLOR[status] }}
      >
        {message}
      </span>
    </div>
  );
};