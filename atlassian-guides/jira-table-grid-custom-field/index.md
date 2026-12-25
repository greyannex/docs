---
title: "Jira table grid custom field: structured tables with JQL search"
description: "Add a configurable table grid custom field to Jira Cloud work items and service portals with calculated columns, CSV import, and JQL search."
---

# Jira table grid custom field: structured tables on work items and portals

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can capture structured rows (such as order lines, test steps, or cost breakdowns) directly inside a Jira custom field with a Forge table grid field type, or paste a static table into the issue description by hand.

---

## Structured rows saved right inside the Jira field

**Table Grid Field** adds a Jira custom field type that works on work item views, create/transition screens, and Jira Service Management request forms. Data lives in the field itself, so it travels with search, export, and the REST API.

![Table Grid Field on a Jira work item create screen](/assets/table_grid_field_prod_clean.png)

### Key features

- **Up to 12 columns** (6 types): **Text**, **Number** (optional min/max), **Date** (`YYYY-MM-DD`), **Checkbox**, **Drop-down** (up to 50 options), and up to 4 **Calculated** columns (`×`, `+`, `−`, `÷`, rounded to 2 decimal places).
- **Per-context setup & templates:** each field context holds its own columns. Admins can reuse up to 50 site-wide **column templates**.
- **Built-in starting points:** **Order lines**, **Test steps**, and **Cost lines**.
- **Spreadsheet paste & CSV import:** paste tab-separated cells or import a local `.csv` file (up to 256 KB) with a preview before adding rows.
- **JQL search:** query `"Parts.Rows" > 0`, `"Parts.Total" >= 100`, or `"Parts.Text" ~ "valve"` directly in Jira search.
- **Work item panel & safe export:** view all Table Grid Fields on an issue, copy as a table, or export formula-safe CSV.

### Limits to know

- Up to **60 rows** per table (default 25) and **30,000 bytes** stored per field value.
- Everywhere outside the editor and panel (lists, boards, mobile, CSV search export, Plans), Jira displays the field's text summary (e.g. `2 rows · total 12 · Valve, Seal kit`).
- JSM **Forms** and Jira's CSV importer cannot populate Forge custom fields (add the field to the request type directly).
- **Zero external egress:** runs entirely on Atlassian Forge with no outbound network access.

[Read the full Table Grid Field guide](/TABLE_GRID_FIELD_GUIDE.html)

---

## Without an app

1. Add a standard Markdown table inside the Jira issue description or a comment template.
2. Calculate row totals and column sums manually and maintain formatting whenever someone adds a row.

**Trade-off:** Jira cannot validate column types, compute totals, enforce required cells, or search individual table rows/totals via JQL.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I search Table Grid Field values with JQL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Each field supports Rows, Total, and Text properties, for example \"Parts.Total\" >= 100 and \"Parts.Text\" ~ \"valve\"."
      }
    },
    {
      "@type": "Question",
      "name": "Does Table Grid Field work on Jira Service Management customer portals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, when added directly to the request type. JSM Forms cannot hold Forge custom fields."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to existing data if an admin renames or deletes a column?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Columns match by internal id, so renaming updates cleanly. Deleted columns stay visible greyed out until an editor chooses Keep or Drop on the next save."
      }
    }
  ]
}
</script>
