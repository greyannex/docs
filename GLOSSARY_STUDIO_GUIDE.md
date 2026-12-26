---
title: "Glossary for Confluence — Glossary & Acronym Dictionary (Confluence glossary app)"
description: "Confluence glossary app for a shared A to Z glossary for Confluence spaces and Jira projects. Search terms, import CSV or JSON, and show the same list on any page."
---

# Glossary & Acronym Dictionary — User Guide

**Give new people one place to look up what SLO means.** Keep a single A to Z list for a whole Confluence space or Jira project. Add it to as many pages as you like; they all show the same list.

- Search terms, acronyms and definitions
- Filter by letter or category
- Find out straight away if a term is already taken, or if an acronym is shared

[View Glossary & Acronym Dictionary on Atlassian Marketplace](https://marketplace.atlassian.com/apps/914155324). No charge for up to 10 users, then $0.29 per user a month.

![Glossary & Acronym Dictionary](./assets/glossary_studio_prod_clean.png)

**Works in:** Confluence, and Jira once an admin connects it ([how](#use-it-in-jira)).

The glossary is saved on your own Atlassian site. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Quick start

1. **Confluence:** edit a page, type `/`, and choose **Glossary & Acronym Dictionary**.
   **Jira:** open an issue and open the **Glossary & Acronym Dictionary** panel.
2. Click **Edit**. To get started quickly, click **Load example**, or click **Import CSV** (supports UTF-8 BOM, CRLF and semicolon files, with a preview showing any bad row numbers before importing).
3. Add terms with the form (**Term**, **Acronym**, **Category**, **Definition**, then **Add term to draft**), or edit the glossary under **Advanced (JSON)**.
4. Click **Save** (works on unpublished draft pages too). The app follows your site's light or dark theme automatically.

**One glossary per space or project, plus an optional company-wide glossary.** Every Glossary macro in the same Confluence space shows the same glossary, and every issue in a Jira project shares that project's glossary. Optionally, a space admin of the source space can link one shared Confluence space (not a personal space) as a **company-wide glossary** shown read-only across every other space and Jira project. Before returning any company-wide terms, the app verifies with Confluence that the viewing user can read that source space — failing closed (showing zero terms) on 403/404, missing spaces, or API errors so restricted spaces never leak. Existing per-space and per-project glossaries stay unchanged.

![Glossary & Acronym Dictionary on a published Confluence page](./assets/glossary_reader_live.png)

![Adding terms, CSV import and shared acronym warning](./assets/glossary_editor_light.png)

## Find terms

Use the search box, the category list or the letter list (A–Z) to narrow the glossary. **Export CSV** and **Export JSON** download the whole glossary (CSV exports guard against spreadsheet formulas).

## Copied pages and export view

- **Same space:** every Glossary macro in the space already shares the same glossary.
- **Copied to another space:** when an editor opens a page copied into a space whose glossary is empty, the app asks: *"This page was copied from another space. Copy its glossary (N terms) into this space?"* Nothing is written until you click **Copy glossary**. Readers never see another space's terms.
- **Confluence export view:** Confluence's export view includes the glossary as a table.

## JSON format

```json
[
  {
    "term": "Service Level Objective",
    "acronym": "SLO",
    "category": "Reliability",
    "definition": "The target level of reliability for a service.",
    "ownerTeam": "SRE"
  }
]
```

`term` and `definition` are required. `acronym`, `category` and `ownerTeam` are optional; `ownerTeam` can be set in the JSON editor.

## Rules

| Rule | Limit |
| --- | --- |
| Term | Required, up to 200 characters, unique in the glossary |
| Acronym | Optional, up to 32 characters; shared acronyms show a warning listing every meaning |
| Category, owner team | Up to 100 characters each |
| Definition | Required, up to 4,000 characters |
| Terms shown at once | 300 (search or filter to find others) |

Restoring an older version of the page doesn't bring back older content in this app. To keep a copy, export it first.

Text is always shown as text, so HTML or scripts in a definition never run.

## Who can save

Anyone who can see the page or issue can read the glossary. Saving needs permission to edit the page or issue the glossary is on. If two people save at once, the second save is refused as out of date; reload and reapply your change. Unsaved drafts are kept in your browser.

**Public pages:** If your site lets people open this space without signing in (anonymous access), they can see this too, but can't change it. They see the whole glossary for that space, not only the terms on that page. On a page shared with a Confluence public link, Confluence hides all Marketplace apps, including this one.

## Use it in Jira

The app works in Confluence as soon as it's installed. To add it to Jira on the same site, an admin opens **admin.atlassian.com → Apps → Connected apps → Connections** and connects Jira. Issues then have a **Glossary & Acronym Dictionary** panel. Very early installs (version 2.0.0) need updating first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save one glossary per space or project (and the optional company-wide source space pointer). |
| `read:page:confluence`, `read:jira-work` | Check that you can edit the page or issue before saving. |
| `read:space:confluence` | Verify that the viewing user can read the configured company-wide source space (and that an admin holds `administer` permission when linking/unlinking it; fail-closed, zero write scopes). |

## FAQ

**Is our terminology stored outside Atlassian?** No. It is stored in Forge storage on your site.

**What happens if the licence lapses?** The glossary still displays, read-only. Saving needs an active licence or trial.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Glossary & Acronym Dictionary",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Atlassian Confluence Cloud, Atlassian Jira Cloud",
      "url": "https://greyannex.com/GLOSSARY_STUDIO_GUIDE.html",
      "installUrl": "https://marketplace.atlassian.com/apps/914155324",
      "description": "Confluence glossary app for a shared A to Z glossary for Confluence spaces and Jira projects. Search terms, import CSV or JSON, and show the same list on any page.",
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
          "name": "Is our terminology stored outside Atlassian?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It is stored in Forge storage on your site."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the licence lapses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The glossary still displays, read-only. Saving needs an active licence or trial."
          }
        }
      ]
    }
  ]
}
</script>
