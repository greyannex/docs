---
title: "CSV & JSON Table Studio — Confluence & Jira Forge App Guide"
description: "Zero-egress Atlassian Forge app turning CSV or JSON into sortable, filterable tables with numeric Sum/Avg summaries and formula-safe CSV export."
---

# CSV & JSON Table Studio — User Guide

**Works in:** Confluence (macro — primary/required product), plus optional Jira on the same site (issue panel, enabled in Cross-Product App release `v3.2.0+` by connecting Jira under *admin.atlassian.com → Apps → Connected apps → Connections*; initial `v2.0.0` installations run standalone in Confluence)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. Data is parsed in your browser and saved in Forge storage on your own site.
**Atlassian Marketplace:** [View and install CSV & JSON Table Studio on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3191391252)

Table Studio turns pasted or imported CSV or JSON into a sortable, filterable table, with Sum and Avg shown under numeric columns. Everyone who views the page or issue sees the same saved table.

![CSV & JSON Table Studio](./assets/table_studio_prod_clean.png)

---

## Quick start

1. **Confluence:** edit a page, type `/`, and choose **CSV & JSON Table Studio**.
   **Jira:** open an issue and open the **CSV & JSON Table Studio** panel.
2. Click **Edit**, then choose a **Source format**:
   - **CSV (first row is the header)**
   - **JSON (list of flat objects)**: each object's keys become columns.
3. Paste your data or click **Import file**. The preview updates as you type.
4. Type in **Filter rows** to narrow the table, and click a column header to sort.
5. Click **Save**. The data, sort and filter become the default view for everyone.

**Export CSV** downloads the rows that match the current filter, in the current sort order.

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
      "description": "Zero-egress Atlassian Forge app turning pasted or imported CSV or JSON into sortable, filterable tables with numeric Sum and Avg summaries and spreadsheet formula protection.",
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
