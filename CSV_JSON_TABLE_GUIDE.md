---
title: "CSV & JSON Table Studio: turn an export into a Confluence table"
description: "Paste or import CSV or JSON and get a table on the page that people can sort, filter and export. Sums and averages under number columns."
---

# CSV & JSON Table Studio — User Guide

**Put the export on the page, not a picture of it.** Paste or import a CSV file or a JSON list and get a table people can sort, filter and download.

- Optional sum and average totals per column (off by default for new tables; pre-existing tables keep their totals)
- Supports comma, semicolon or tab delimiters and point or comma decimals
- Chronological date sorting (asks DMY or MDY when dates are ambiguous)
- One saved view for everyone who opens the page
- Export just the rows you filtered

[View CSV & JSON Table Studio on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3191391252). No charge for up to 10 users, then $0.29 per user a month.

![CSV & JSON Table Studio](./assets/table_studio_prod_clean.png)

**Works in:** Confluence, and Jira once an admin connects it ([how](#use-it-in-jira)).

Your data is saved on your own Atlassian site. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Quick start

1. **Confluence:** edit a page, type `/`, and choose **CSV & JSON Table Studio**.
   **Jira:** open an issue and open the **CSV & JSON Table Studio** panel.
2. Click **Edit**, then choose a **Source format**:
   - **CSV (first row is the header)**: delimiter (`Auto-detect`, comma, semicolon or tab) and decimal mark (`Point` or `Comma`) are selectable. Uneven rows are padded and blank/duplicate headers are renamed cleanly with a notice.
   - **JSON (list of objects)**: accepts plain arrays or wrapped objects; nested keys flatten with dot notation (`a.b`).
3. Paste your data or click **Import file**. The preview updates as you type.
4. Tick **Column totals** for any numeric column that should display Sum and Avg.
5. Type in **Filter rows** to narrow the table, and click a column header to sort (dates sort chronologically; ambiguous `01/02/2026` dates prompt for `DMY` vs `MDY`).
6. Click **Save** (works on unpublished draft pages too). The data, sort, totals and filter become the default view for everyone, and the app follows your site's light or dark theme.

**Export CSV** downloads the rows that match the current filter, in the current sort order. Valid `http` and `https` links in cells are clickable and open in a new tab; unsafe schemes such as `javascript:` stay plain text.

![CSV & JSON Table Studio on a published Confluence page](./assets/table_reader_live.png)

![Editing CSV with delimiter, decimal mark and column total controls](./assets/table_editor_light.png)

![Filtering rows and sorting columns](./assets/table_filter_sort_light.png)

## Copied pages and export view

- **Copied pages:** Copying a Confluence page carries the saved table over automatically when an editor opens the copy. Editing the copy leaves the original page unchanged.
- **Confluence export view:** Confluence's export view includes the saved table rows and headers.

## Who can save

Anyone who can see the page or issue can view the table. Saving needs permission to edit that page or issue. If two people edit at once, the second save is refused as out of date, so nobody silently overwrites someone else; reload and reapply your change.

## Safety

- Cells are always shown as text, so HTML or scripts in your data never run.
- **Spreadsheet formula protection:** cells that start with `=`, `+`, `-` or `@` followed by formula commands (such as `=HYPERLINK(` or `=cmd`) are refused, so an exported CSV can't run formulas in Excel or Sheets.
- Badly formed CSV (ragged rows, empty headers) or JSON gets an amber message that points at the problem.

## Limits

| Limit | Value |
| --- | --- |
| Rows per table | 5,000 |
| Rows shown on screen at once | 500 (filter to find others; Export CSV includes every matching row) |
| Stored table size | about 240 KB, Forge's per-item limit |

**Public pages:** If your site lets people open this space without signing in (anonymous access), they can see this too, but can't change it. On a page shared with a Confluence public link, Confluence hides all Marketplace apps, including this one.

- On Confluence **page templates**, the macro displays a clean message (*"Add a table here. It is saved with this template."*) with no error. Confluence **Search text** config indexes table headers and sample text; the Confluence Search text hint is automatically hidden inside Jira issue panels.
- Restoring an older version of the page doesn't bring back older content in this app. To keep a copy, export it first.

## Use it in Jira

The app works in Confluence as soon as it's installed. To add it to Jira on the same site, an admin opens **admin.atlassian.com → Apps → Connected apps → Connections** and connects Jira. Issues then have a **CSV & JSON Table Studio** panel. Very early installs (version 2.0.0) need updating first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save each table for its macro or issue. |
| `read:page:confluence`, `read:jira-work` | Check that you can edit the page or issue before saving. |

## FAQ

**Is my data sent anywhere?** No. It is parsed in your browser and stored in Forge storage on your site.

**What happens if the licence lapses?** Saved tables still display, read-only. Saving needs an active licence or trial.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "CSV & JSON Table Studio",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Atlassian Confluence Cloud, Atlassian Jira Cloud",
      "url": "https://greyannex.com/CSV_JSON_TABLE_GUIDE.html",
      "installUrl": "https://marketplace.atlassian.com/apps/3191391252",
      "description": "Paste or import CSV or JSON and get a table on the page that people can sort, filter and export. Sums and averages under number columns.",
      "publisher": {
        "@type": "Organization",
        "name": "Grey Annex",
        "url": "https://greyannex.com"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is my data sent anywhere?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It is parsed in your browser and stored in Forge storage on your site."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the licence lapses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Saved tables still display, read-only. Saving needs an active licence or trial."
          }
        }
      ]
    }
  ]
}
</script>
