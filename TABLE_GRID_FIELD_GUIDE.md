# Table Grid Field — User Guide

**Works in:** Jira (including service portals)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. There is no remote server and no outside file of any kind: no fonts, scripts or images are loaded from the internet.

Table Grid Field adds a field type to Jira: a table with columns you choose, filled in on work items and on customer request forms. The table is saved in the field itself, so it travels with the work item in search, export and the REST API.

![Table Grid Field on a Jira work item create screen](./assets/table_grid_field_prod_clean.png)

---

## Quick start

1. As a Jira admin, go to **Settings → Work items → Fields** and choose **Create new field**.
2. Pick **Table Grid Field**, name the field (for example **Parts**) and add it to the screens and request types that need it.
3. Open the field's context and choose **Configure**. Set up the columns, then choose **Save column setup**.
4. Open a work item, choose the field and fill in the table. Choose **Save**.

## Setting up columns (Jira admins)

Each field context has its own columns, so one field can mean different things in different projects. Jira lets only Jira admins open this screen.

- **Columns:** 1 to 12, each with a name (up to 40 characters) and a type:
  - **Text**: up to 255 characters.
  - **Number**: an optional minimum and maximum.
  - **Date**: stored as `YYYY-MM-DD`.
  - **Checkbox**: ticked or not.
  - **Drop-down**: 1 to 50 options of up to 60 characters each.
  - **Calculated**: two number or calculated columns of the same row with `×`, `+`, `−` or `÷`, for example **Qty × Unit price**. Up to 4 per table. Results are rounded to 2 decimal places, half away from zero. A blank value gives a blank result, and so does dividing by zero (with a note in the cell). A calculated column can't use itself, directly or through another.
- **Required:** a row can't be saved with that cell empty.
- **Default for new rows:** pre-fills the column in every new row.
- **Total column:** one number or calculated column whose sum is shown in the field's summary and can be searched with JQL.
- **Most rows in one table:** 1 to 60 (25 unless you change it).
- **Sample:** a live preview of the header and one row, with any problems listed under it.

**Column templates.** Choose **Save as template** to keep the current columns under a name, and **Use template** to start another context from one. Templates are shared across your site. Only Jira admins can save or delete them, and a site can keep up to 50.

**Changing columns later.** Renaming a column changes its name everywhere the next time a table is opened, because columns are matched by an internal id. Deleting a column keeps its data in existing tables, shown greyed as a removed column. The next time someone saves that table, they choose **Keep** (the data stays) or **Drop** (the data is removed). A drop-down option you delete stays in the cells that already hold it, marked as no longer an option, until someone changes or clears it.

## Common tables

The first time a context is configured, the setup screen offers three starting points. Each can be changed before you save.

| Table | Columns |
| --- | --- |
| **Order lines** | Part (text, required), Qty (number, at least 0, default 1), Unit price (number, at least 0), Line total (calculated: Qty × Unit price, total column) |
| **Test steps** | Step (text, required), Expected result (text), Passed (checkbox), Tested on (date) |
| **Cost lines** | Item (text, required), Category (drop-down: Labour, Materials, Travel, Other), Amount (number, total column) |

## Filling in the table

The grid opens wherever Jira shows the field's editor: the work item view, the create dialog, a transition screen and a service portal request form.

- **Add row**; for each row, **Duplicate**, **Delete**, **Move up** and **Move down**. On a narrow screen (such as a phone on the portal) the row actions fold into a **Row actions** menu, and wide tables scroll sideways.
- **Undo** reverses the last 20 changes. **Clear table** removes every row (and can be undone too).
- **Keyboard:** the arrow keys move between cells, **Enter** starts and ends editing a cell, **Escape** undoes the cell you are editing, **Tab** moves on, and **Ctrl+Enter** (**⌘+Enter** on a Mac) saves.
- **Numbers** use your browser's decimal mark. A number that could be read two ways, such as `1,234` where `.` is the decimal mark, is refused with a message instead of guessed.
- The **footer** shows the row count, the total (if there is a total column) and the size of the table against the 30,000-byte limit Jira can store. A full table can't be saved: remove some rows or shorten text.
- Cells that can't be saved are outlined and explained. **Save** says which row to fix first.
- Unsaved changes are kept in your browser until the table is saved, so closing the tab by accident doesn't lose them. **Cancel** drops them.
- **Create, transition and portal forms:** the table is handed to the form as you type, so it is saved when the form is submitted. There is no separate save step.
- **Two people at once:** Jira keeps the last save. If someone else saved the table while you had it open, **Save** warns you first. Press **Save** again to keep your version.

## Paste and import

- **Paste cells** opens a box for cells copied from a spreadsheet (tab-separated) or CSV text. Pasting several cells straight into a grid cell does the same.
- **Import CSV file** reads a `.csv` file of up to 256 KB in your browser. The file is never uploaded anywhere.
- Columns are matched **by position** to the columns you can type in (calculated columns are filled in for you). A first row that repeats the column names is skipped.
- A **preview** shows how many rows will be added, which cells don't fit their column (they are left empty) and how many rows are past the table's row limit (they are not imported). Nothing changes until you choose **Add rows**, and **Undo** takes them out again.

## The work item panel

The **Table Grid Field** panel on a work item shows every Table Grid Field on it that holds a table: all rows, with column totals for number columns. Each table has:

- **Copy as table**: copies the table so it pastes as a table into Confluence, email or a spreadsheet.
- **Export CSV**: downloads the table as a CSV file. Cells that start with `=`, `+`, `-` or `@` are neutralised, so a spreadsheet won't run them as formulas.

The panel is read-only; edit the table in the field. Jira doesn't add the panel to every work item: open it from the work item's **Apps** menu. A work item with no tables shows one short line, `No tables on this work item yet.`

## Searching with JQL

Each Table Grid Field can be searched by three properties:

| Property | What it holds | Example |
| --- | --- | --- |
| `Rows` | Number of rows | `"Parts.Rows" > 0` |
| `Total` | Sum of the total column | `"Parts.Total" >= 100` |
| `Text` | Every text and drop-down cell | `"Parts.Text" ~ "valve"` |

Replace `Parts` with your field's name. The property goes inside the quotes: `"Parts".Rows` is an error. A name without spaces needs no quotes, as in `Parts.Rows > 0`.

## Where Jira shows only a summary

Everywhere outside the editor and the panel, Jira shows the field's **summary**, such as `2 rows · total 12 · Valve, Seal kit`. That includes the work item list and search results, boards, CSV export from search, bulk edit, Jira mobile and Plans. Also:

- Jira Service Management **Forms** can't hold Forge custom fields. Add the field to the request type itself instead.
- Jira's **CSV import** can't fill this kind of field.
- **Plans** doesn't read the field's properties.

## What the stored value looks like

Jira stores the table as JSON in the field, so the REST API and automation see it directly:

```json
{ "v": 1,
  "cols": [{ "id": "c1", "name": "Part", "type": "text" }, { "id": "c2", "name": "Qty", "type": "number" }],
  "rows": [["Valve", 2], ["Seal kit", 10]],
  "rowCount": 2, "total": 12, "cellText": "Valve Seal kit", "summary": "2 rows · total 12 · Valve, Seal kit" }
```

Calculated cells are stored as plain numbers. Jira refuses a value that isn't a valid table, with `This table isn't valid. Reopen the field and save it again.` If a field holds data in another shape (for example written by a script), the editor offers to replace it with an empty table.

## Limits

| Limit | Value |
| --- | --- |
| Columns | 12 (up to 4 calculated) |
| Rows | 60 (25 unless an admin changes it) |
| Column name | 40 characters |
| Text cell | 255 characters |
| Drop-down | 50 options of up to 60 characters |
| Table size | 30,000 bytes |
| Searchable text | 4,000 characters |
| Summary | 200 characters |
| Import file | 256 KB |
| Undo | 20 steps |
| Column templates | 50 per site, names up to 60 characters |

## Licence

Jira saves the field's value itself, not the app, so a lapsed licence can't stop a save made outside the app. Inside the app, with an inactive licence the editor opens read-only with `Your Table Grid Field license is inactive. Tables can be viewed and exported, but not changed.` The panel shows the same line and still exports, and column templates can't be saved or deleted.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the column templates Jira admins save. |
| `read:jira-work` | Read the work item's Table Grid Fields for the panel; check that you are a Jira admin before a template is saved or deleted; and check that you can see the work item or project before the field's columns are read. |
| `read:custom-field-contextual-configuration:jira` | Read the columns a Jira admin set up for the field, so the table can be filled in on create, edit, transition and request forms. Jira lets only admins and the field's own app read them, so the app reads them itself, after the check above. Nothing is stored. |

## FAQ

**Is my table sent anywhere?** No. The table is stored in the Jira field on your site, and the app makes no outbound calls. The app's own storage holds only column templates.

**Who can see a table?** Anyone who can see the field on the work item or request, following your Jira permissions. Customers can fill it in on the portal request form when the field is on the request type; Jira admins should keep **Service project customer – portal access** in the service project's **Browse projects** permission scheme so portal customers can open the field's column setup.

**Can Jira Automation copy a table?** Not with the field list: Automation's **Edit work item** action doesn't list this field, so a rule can't copy it from one work item to another that way.

**Does it match dark mode?** Yes. It uses Jira's own colours and font in light and dark themes.

Questions: [support@greyannex.com](mailto:support@greyannex.com).
