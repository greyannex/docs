---
title: "Import CSV into a Confluence table (sortable and filterable)"
description: "How to turn a CSV file into a sortable, filterable Confluence CSV table with optional Sum and Avg totals, with and without a Marketplace app."
---

# Import CSV into a Confluence table

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence Cloud does not turn uploaded CSV files into interactive filterable tables natively — you can import a CSV or JSON file into a sortable, filterable table macro with a Forge app, or paste rows into a static native table by hand.

---

## Turn a CSV file into a sortable, filterable table on the page

**CSV & JSON Table Studio** turns pasted or imported CSV (comma, semicolon, or tab delimiters; point or comma decimals) or JSON into its own sortable, filterable Confluence table macro. Data is parsed in your browser and stored on your Atlassian site with **zero declared outbound network permissions**.

![CSV & JSON Table Studio displaying a sortable, filterable CSV table with Sum and Avg totals on a published Confluence Cloud page](/assets/table_reader_live.png)

### Working CSV example you can import

Save this as `costs.csv` and select it with **Import file** in the macro editor (or paste it directly):

```csv
Service,Team,Environment,Monthly cost (USD),Change
Checkout API,Payments,Production,1840,4.2
Search index,Discovery,Production,1320,-2.1
Image resizing,Platform,Production,960,1.4
Reporting jobs,Data,Production,780,7.9
Email sender,Platform,Production,410,0.3
Feature flags,Platform,Production,180,2.6
```

### What to expect

- **Sort & filter:** click any column header to sort (dates sort chronologically; ambiguous `01/02/2026` dates ask whether to use `DMY` or `MDY`) and type in **Filter rows** to narrow the view.
- **Optional totals & filtered export:** tick **Column totals** on numeric columns for **Sum** and **Avg**, save one shared default view for everyone, and use **Export CSV** inside the macro to download the currently filtered and sorted rows.
- **Safety & limits:** up to **5,000 rows** per table (**500 shown at once**; filter to inspect others), ~**240 KB** Forge storage limit per item, spreadsheet formula protection on exported cells, draft saving, copied pages that get the table once an editor opens the copy, and full table rows included in Confluence's export view.
- **Scope note:** this app turns a CSV or JSON source into its own interactive table macro — it does **not** convert or export an existing native Confluence table into CSV.

[Read the full CSV & JSON Table Studio guide](/CSV_JSON_TABLE_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3191391252?hosting=cloud&tab=overview)

---

## Without an app

1. Open the `.csv` file in Excel, Google Sheets, or LibreOffice Calc, copy the cells, and paste them into a native Confluence table on the page.
2. Optionally attach the original `.csv` file to the page so teammates can download the raw data.

**Trade-off:** a native table shows static rows without built-in row filtering, chronological date sorting on mixed formats, Sum/Avg totals, or filtered CSV downloads, and re-importing updates means replacing the pasted table by hand.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I import a CSV file into Confluence Cloud as a sortable, filterable table?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Confluence Cloud does not turn CSV files into interactive filterable tables natively. You can use CSV & JSON Table Studio to import CSV or JSON into a sortable, filterable table macro with optional Sum and Avg totals, or copy and paste cells from a spreadsheet into a static native Confluence table by hand."
      }
    },
    {
      "@type": "Question",
      "name": "Does CSV & JSON Table Studio convert existing native Confluence tables to CSV?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. CSV & JSON Table Studio turns a CSV or JSON file into its own interactive table macro (and lets you export the filtered rows from that macro). It does not convert an existing native Confluence table into CSV."
      }
    },
    {
      "@type": "Question",
      "name": "How many rows can a CSV table hold in CSV & JSON Table Studio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Up to 5,000 rows per table (about 240 KB Forge storage limit per item). Up to 500 rows are shown on screen at once, while Export CSV downloads every row matching the current filter."
      }
    }
  ]
}
</script>
