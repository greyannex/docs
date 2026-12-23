---
title: "Create a glossary in Confluence"
description: "How to build a searchable company glossary and acronym dictionary in Confluence Cloud, with and without a Marketplace app."
---

# Create a glossary in Confluence

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Every growing team collects acronyms and internal terms (`SLA`, `SLO`, `CSP`, `MTTR`) that new hires have to look up repeatedly. Here are two clean ways to keep one glossary in Confluence Cloud.

---

## Option 1: Built-in Confluence table (free, zero apps)

1. Create a top-level page named **Glossary** (or **Acronyms**) in your main space.
2. Add a 4-column table: **Term**, **Acronym**, **Category**, **Definition**.
3. Pin a link to the page in your space sidebar shortcuts so anyone can reach it in one click.
4. Keep entries sorted alphabetically so readers can press `Ctrl+F` / `Cmd+F` quickly.

**Trade-off:** each other page that wants to show the glossary needs either a link back or a manual copy (which quickly drifts out of date).

---

## Option 2: One shared A–Z glossary across the whole space

**Glossary & Acronym Dictionary** keeps one searchable dictionary for each Confluence space (or Jira project). Add the macro to any page in that space and everyone sees the exact same list — update a term once and every page updates.

![Glossary & Acronym Dictionary rendered on a published Confluence page in light mode](/assets/glossary_reader_live.png)

### Ready-to-import CSV example

Save this as `glossary.csv` and import it directly in the editor:

```csv
term,acronym,category,definition
Content Security Policy,CSP,Security,Browser rules limiting which scripts and resources a page may load.
Mean Time To Recovery,MTTR,Operations,Average time from outage start to full service restoration.
Service Level Agreement,SLA,Reliability,The service commitment promised to customers in a contract.
Service Level Indicator,SLI,Reliability,The metric used to measure reliability such as successful requests.
Service Level Objective,SLO,Reliability,The target value set for a Service Level Indicator.
```

### Equivalent JSON example

```json
[
  {
    "term": "Service Level Agreement",
    "acronym": "SLA",
    "category": "Reliability",
    "definition": "The service commitment promised to customers in a contract."
  },
  {
    "term": "Service Level Objective",
    "acronym": "SLO",
    "category": "Reliability",
    "definition": "The target value set for a Service Level Indicator."
  }
]
```

![Glossary & Acronym Dictionary editor showing term entry and CSV/JSON import/export](/assets/glossary_editor_light.png)

### What to expect

- **Duplicate protection:** exact duplicate terms are refused. If two different teams share the same acronym (for example `CSP` or `PM`), both are allowed and a warning lists every meaning.
- **CSV & JSON round-trip:** import and export your full glossary in either format; concurrent edits cannot silently overwrite each other.
- **Copied pages:** copying a page into another space prompts before copying its glossary (`"This page was copied from another space. Copy its glossary (N terms) into this space?"`).
- **Drafts & export view:** saves on Confluence drafts and includes the term table in Confluence's export view.
- **Current limit:** terms are **not automatically highlighted inline** inside regular page prose. One glossary is stored per Confluence space or Jira project.
- **Price:** free for up to 10 users, then $0.55/user/month. Runs on Atlassian Forge with zero external egress.

[Read the full Glossary & Acronym Dictionary guide](/GLOSSARY_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/914155324?hosting=cloud&tab=overview)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can multiple Confluence pages share one glossary without copying it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. With Glossary & Acronym Dictionary, one glossary is stored per Confluence space and every page containing the macro renders that same live list."
      }
    },
    {
      "@type": "Question",
      "name": "Does Glossary & Acronym Dictionary import CSV and JSON files?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can import and export your space or project glossary in both CSV and JSON formats."
      }
    },
    {
      "@type": "Question",
      "name": "Does it highlight glossary terms automatically inside page text?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Terms are displayed in the searchable A-Z glossary macro rather than highlighted inline across page prose."
      }
    }
  ]
}
</script>
