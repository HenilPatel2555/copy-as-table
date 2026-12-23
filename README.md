# Copy as Table

A PCF code component for Power Apps canvas apps. Add it to a screen, point it at your data, and your users can copy the rows and paste them into Outlook, Word, Teams or Excel as a proper formatted table.

## Why I built this

I kept seeing the same question in the Power Platform Community: "How do I copy gallery data into an email and keep it as a table?" The built-in `Copy()` function only puts plain text on the clipboard, so the columns, borders and header are gone when you paste.

This control copies the data as HTML (for Outlook, Word and Excel) and as tab-separated text (for Notepad and anything else that only takes plain text). The app you paste into picks the format it understands.

## What it does

It copies up to 2000 rows. If the source has more than that, the user gets a warning instead of a silently incomplete table.

Person columns show just the person's name, and choice and lookup columns show just the value, not the raw JSON that Power Apps passes around. Rich text columns are cleaned up to plain words. Number columns are aligned to the right, and codes like `007` stay as text when you paste into Excel.

You can also change the header color, turn the row stripes off, change the button text and set your own date format.

## Installing it

1. Download the managed solution (`CopyAsTable_x_x_x_managed.zip`) from the [Releases](../../releases) page.
2. Make sure code components are allowed in your environment. In the [Power Platform admin center](https://admin.powerplatform.microsoft.com), go to your environment, then Settings > Product > Features, and turn on "Power Apps component framework for canvas apps".
3. In [Power Apps](https://make.powerapps.com), go to Solutions > Import solution and import the zip.

There is also an unmanaged zip in each release. You only need that one if you want to change the control yourself.

## Using it in an app

In Power Apps Studio, open the Insert pane, select **Get more components**, go to the **Code** tab, and import **Copy as Table**. It then shows up under **Code components** in the Insert pane.

After you add it to a screen:

- Set **Items** to your data, for example `'Orders'` or `Filter(Orders, Status = "Open")`.
- Choose the columns under **Fields** in the Properties pane. The order you set there is the column order in the copied table.

### Properties

| Property | Default | Example |
|---|---|---|
| Items | | `Filter(Orders, Status = "Open")` |
| headerColor | `"#0F6CBD"` | `"#C00000"` |
| showStripes | `true` | `false` |
| buttonText | `"Copy table"` | `"Copy orders"` |
| dateFormat | empty | `"dd/MM/yyyy"` |

`headerColor` only accepts hex colors like `#C00000` or `#FFF`. Anything else falls back to the default blue. The header text switches between black and white on its own, depending on how light the color is.

`dateFormat` uses the same letters as `Text()` in Power Fx: `yyyy`, `yy`, `MMMM`, `MMM`, `MM`, `M`, `dddd`, `ddd`, `dd` and `d`. Put fixed text in single quotes, like `"dd MMM yyyy 'week'"`. If you leave it empty, dates look exactly as they do in your app. Month and day names follow the user's browser language. Times aren't supported, only dates.

## A few things I learned about big lists

These came out of testing against a SharePoint list with about 53,000 rows.

**By default, a PCF control only gets 25 rows.** My first version happily said "Copied 25 rows!" for that list. The control now asks Power Apps for up to 2000 rows when it loads.

**Filter in Items, not afterwards.** If your formula is delegable (for example `Filter()` with `StartsWith()` or `=`), SharePoint does the filtering on the whole list. So the 2000-row limit applies to the result, not to the list. A record that sits at row 49,000 still gets copied, as long as the filter returns 2000 rows or fewer.

**Don't use `Gallery.AllItems` in Items.** A gallery loads rows in batches while you scroll, so `AllItems` often doesn't have every row yet. Copy the gallery's filter formula into Items instead.

## Known limitations

- Built and tested for canvas apps in the browser and in Power Apps Studio. I haven't tested it inside Teams or embedded in a SharePoint page.
- 2000 rows maximum per copy.
- Excel likes to turn anything that looks like a date into its own date format after you paste. That's Excel, not the control. Select the column, press Ctrl+1, and pick the format you want.
- Image and attachment columns can't be turned into text, so leave them out of Fields.

## Building from source

You'll need Node.js (LTS), the .NET SDK and the Power Platform CLI.

```powershell
npm install
npm run build
npm start        # opens the local test harness
```

To create the solution zips:

```powershell
cd CopyAsTableSolution
dotnet build              # unmanaged, ends up in bin\Debug
dotnet build -c Release   # managed, ends up in bin\Release
```

## Feedback

Found a bug or have an idea? Please [open an issue](../../issues). This is my first PCF control, so I'm happy to hear what could be better.

## License

[MIT](LICENSE)

Made by [Henil Patel](https://github.com/HenilPatel2555).