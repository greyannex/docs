---
title: "Jira glossary of terms: keep shared Jira terminology in one place"
description: "Keep Jira terminology and acronyms in one searchable glossary shared across every issue in a Jira project, or link a Confluence glossary page from your project."
---

# Jira glossary of terms: keep shared Jira terminology in one place

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can keep one searchable Jira glossary inside every issue in a Jira project with a Forge issue panel, or link a shared Confluence glossary page from your project shortcuts.

---

## One shared glossary inside every Jira issue in a project

**Glossary & Acronym Dictionary** stores one searchable A–Z glossary per Jira project (or Confluence space). Open the **Glossary & Acronym Dictionary** panel on any issue in that project and everyone sees the same list — update a term once and every issue in that project reflects the change.

![Glossary & Acronym Dictionary panel rendered on Jira issue MC-53 in light mode](/assets/glossary_jira_mc53_live.png)

### How to enable it in Jira

1. Install **Glossary & Acronym Dictionary** on your Atlassian site (it works in Confluence straight away).
2. To add it to Jira on the same site, an admin opens **admin.atlassian.com → Apps → Connected apps → Connections** and connects Jira. Very early installs (`2.0.0`) need updating first.
3. Open any Jira issue and open the **Glossary & Acronym Dictionary** panel.
4. Click **Edit**. Start quickly with **Load example**, add terms with the form (**Term**, **Acronym**, **Category**, **Definition**, then **Add term to draft**), edit under **Advanced (JSON)**, or click **Import CSV** (supports UTF-8 BOM, CRLF and semicolon files, with a preview showing any bad row numbers before importing).
5. Click **Save**. The panel follows your site's light or dark theme automatically.

### Ready-to-import CSV example

Save this as `jira-glossary.csv` and import it directly from the panel editor:

```csv
term,acronym,category,definition
Atlassian Document Format,ADF,Architecture,JSON format used for Confluence page and Jira issue bodies.
Content Security Policy,CSP,Security,Browser policy that limits which scripts and styles a page may load.
Customer Managed Encryption Key,CMEK,Security,Encryption key owned by the customer for data at rest.
Recovery Time Objective,RTO,Operations,Maximum acceptable time to restore a service after an outage.
Service Level Objective,SLO,Operations,Internal reliability target measured over a time window.
```

### Equivalent JSON example

```json
[
  {
    "term": "Atlassian Document Format",
    "acronym": "ADF",
    "category": "Architecture",
    "definition": "JSON format used for Confluence page and Jira issue bodies."
  },
  {
    "term": "Service Level Objective",
    "acronym": "SLO",
    "category": "Operations",
    "definition": "Internal reliability target measured over a time window."
  }
]
```

### What to expect

- **One glossary per Jira project:** every issue in the same Jira project shares that project's glossary; another project starts empty.
- **Find terms fast:** search terms, acronyms and definitions, or filter by category and letter (A–Z). Up to 300 terms are shown at once; search or filter to narrow larger lists.
- **Duplicate and acronym checks:** exact duplicate terms are refused. If two teams share the same acronym, both are allowed and a warning lists every meaning.
- **CSV & JSON round-trip:** import and export your full glossary in either format (CSV exports guard against spreadsheet formulas).
- **Permissions and conflicts:** anyone who can view the issue can read the glossary; saving requires permission to edit the issue. Concurrent saves cannot silently overwrite each other.
- **Current limit:** terms are **not automatically highlighted inline** inside Jira issue descriptions or comments.
- **Zero external egress:** data is stored in Forge storage on your own Atlassian site with no outbound network access.

[Read the full Glossary & Acronym Dictionary guide](/GLOSSARY_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/914155324?hosting=cloud&tab=overview)

---

## Without an app

1. Create a **Glossary** page in the Confluence space linked to your Jira project with a 4-column table: **Term**, **Acronym**, **Category**, **Definition**.
2. Add a shortcut to that page in your Jira project's sidebar so contributors can open it in a separate tab, and keep the table sorted alphabetically for `Ctrl+F` / `Cmd+F`.

**Trade-off:** people have to leave the Jira issue to look up a term, and Confluence pages are not automatically checked for duplicate terms or shared acronyms.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Jira issues in the same project share one glossary of terms?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. With Glossary & Acronym Dictionary connected to Jira, one searchable glossary is stored per Jira project and every issue in that project shows that same live list in its issue panel."
      }
    },
    {
      "@type": "Question",
      "name": "How do I turn on Glossary & Acronym Dictionary in Jira?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After installing the app, an admin opens admin.atlassian.com, goes to Apps, Connected apps, Connections, and connects Jira. Issues then show the Glossary & Acronym Dictionary panel."
      }
    },
    {
      "@type": "Question",
      "name": "Does it highlight Jira terminology automatically inside issue descriptions or comments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Terms appear in the searchable A-Z Glossary & Acronym Dictionary panel on the issue rather than highlighted inline inside issue descriptions or comments."
      }
    }
  ]
}
</script>
