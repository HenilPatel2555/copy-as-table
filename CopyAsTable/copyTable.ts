// Writes both HTML and plain text, so each app can pick the format it supports.
async function copyNewWay(html: string, text: string): Promise<void> {
  const item = new ClipboardItem({
    "text/html": new Blob([html], { type: "text/html" }),
    "text/plain": new Blob([text], { type: "text/plain" }),
  });
  await navigator.clipboard.write([item]);
}

// Fallback for browsers that block the Clipboard API.
function copyOldWay(html: string, text: string): boolean {
  let copied = false;

  const onCopy = (event: ClipboardEvent) => {
    if (!event.clipboardData) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    event.clipboardData.setData("text/html", html);
    event.clipboardData.setData("text/plain", text);
    copied = true;
  };

  document.addEventListener("copy", onCopy, true);
  try {
    return document.execCommand("copy") && copied;
  } finally {
    document.removeEventListener("copy", onCopy, true);
  }
}

export async function copyTable(html: string, text: string): Promise<boolean> {
  try {
    await copyNewWay(html, text);
    return true;
  } catch (error) {
    console.warn("Copy as Table: new copy method failed, trying the old one.", error);
  }

  return copyOldWay(html, text);
}