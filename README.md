# Copy as Table

Copy as Table is a PCF control for Power Apps canvas apps. It adds a button to your app. When you click it, the rows are copied as a table. You can paste the table into Outlook, Word, Teams or Excel.

![Copy() pasted into an email compared with Copy as Table pasted into an email](images/preview.png)

## Why I built this

I saw a question in the Power Platform Community: "How do I copy gallery data and keep it as a table when I paste it?" That gave me the idea for this control.

The `Copy()` function in Power Apps copies plain text only. When you paste it into an email, the columns, borders and header are lost.

This control copies the data in two formats. One is an HTML table for Outlook, Word and Excel. The other is plain text for apps like Notepad. The app you paste into uses the format it supports.

## What it does

- Copies your rows as a table with a header, borders and light stripes.
- Copies up to 2000 rows. If your data has more rows, the control shows a warning.
- Shows only the name or value for person, choice and lookup columns, not the raw data behind them.
- Shows rich text columns as plain words.
- Aligns numbers to the right, like in Excel.
- Keeps codes like `007` as text in Excel.
- Shows a short message after each copy, like "Copied 8 rows!".

I tested it with SharePoint lists.

## Install

1. Download `CopyAsTable_x_x_x_managed.zip` from the [Releases](../../releases) page.
2. In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), open your environment. Go to Settings > Product > Features and turn on "Power Apps component framework for canvas apps".
3. In [Power Apps](https://make.powerapps.com), go to Solutions > Import solution and import the zip file.

Each release also has an unmanaged zip. You only need it if you want to change the control.

## Add it to your app

1. In Power Apps Studio, open the Insert pane and select **Get more components**.
2. Go to the **Code** tab, select **Copy as Table** and import it.
3. Add it to your screen from **Code components** in the Insert pane.

## Settings

Select the control to see its settings in the Properties pane:

![Copy as Table settings in the Properties pane of Power Apps Studio](images/properties-pane.png)

- **Table data (Items):** The data to copy, for example `'Orders'` or `Filter(Orders, Status = "Open")`.
- **Fields:** Select **Edit** to choose the columns to copy. Their order is the column order in the table.
- **Header color:** A hex color, like `#107C41`. Other values use the default blue, `#0F6CBD`. The header text is white on dark colors and black on light colors.
- **Show stripes:** Light gray on every second row. On by default.
- **Button text:** The text on the button. The default is "Copy table".
- **Date format:** Leave it empty to keep your app's format, or use any date format, for example:
  - `dd/MM/yyyy` → 08/07/2025
  - `MM/dd/yyyy` → 07/08/2025
  - `yyyy-MM-dd` → 2025-07-08
  - `dd MMM yyyy` → 08 Jul 2025
  - `dddd, d MMMM yyyy` → Tuesday, 8 July 2025

  Use capital `M` for the month. Put fixed words in single quotes, like `"dd MMM yyyy 'week'"`. Times are not supported.

## Examples

Pasted into Excel with the default header. Each value goes into its own cell:

![Table pasted into Excel with the default blue header](images/excel-paste.png)

With a light header color. The header text turns black, so it is easy to read:

![Table pasted into Excel with a light header and black header text](images/custom-header.png)

Pasted into Outlook with a green header, stripes off and the date format `dd MMMM yyyy`:

![Table pasted into Outlook with a green header, no row stripes and dates shown as 08 July 2025](images/outlook-date-format.png)

## Tips for big lists

I tested the control with a SharePoint list of about 53,000 rows.

**Rows per load:** In my first test, the control only got 25 rows from Power Apps. Now it asks for up to 2000 rows.

**Use a filter in Items:** If your filter is delegable, for example `Filter()` with `StartsWith()` or `=`, your data source filters all the rows. The 2000-row limit is for the result. So a row far down the list is still copied, if the filter returns 2000 rows or fewer.

**Don't use `Gallery.AllItems` in Items:** A gallery loads its rows in parts while you scroll, so `AllItems` may not have all the rows yet. Use the same filter as your gallery instead.

## Limitations

- Excel changes dates to its own format after you paste. This is why the Excel examples show dates like `7/8/2025`. To change it, select the column in Excel, press Ctrl+1 and choose a date format.
- Image and attachment columns can't be copied as text. Don't add them to Fields.

## Build from source

You need Node.js (LTS), the .NET SDK and the Power Platform CLI.

```powershell
npm install
npm run build
npm start        # opens the local test page
```

To build the solution files:

```powershell
cd CopyAsTableSolution
dotnet build              # unmanaged, in bin\Debug
dotnet build -c Release   # managed, in bin\Release
```

## Feedback

If you find a bug or have an idea, please [open an issue](../../issues). This is my first PCF control, and I'm happy to get feedback.

## License

[MIT](LICENSE)

Made by [Henil Patel](https://github.com/HenilPatel2555).