---
title: "Entity relationship diagrams in Confluence (ER diagrams)"
description: "How to create and edit a Confluence entity relationship diagram (ER diagram) using Mermaid erDiagram syntax, with and without a Marketplace app."
---

# Entity relationship diagrams in Confluence

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence Cloud does not render entity relationship (ER) diagrams from text natively — you can write and render Mermaid `erDiagram` schemas directly on the page with a Forge macro, or export static images by hand.

---

## Render and edit ER diagrams directly on the page

**Mermaid Diagram Studio** renders Mermaid `erDiagram` definitions directly inside Confluence Cloud pages (and Jira Cloud issues) with live preview as you type. It bundles Mermaid `12.4.1` and runs on Atlassian Forge with **zero declared outbound network permissions**, so schema names, tables, and relationships stay on your Atlassian site.

![Entity relationship diagram rendered live on a Confluence Cloud page with Mermaid Diagram Studio](/assets/mermaid_er_diagram_live.png)

### Working example you can paste

```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : included_in
  CUSTOMER {
    int id PK
    string email UK
    string name
  }
  ORDER {
    int id PK
    int customer_id FK
    date created_at
    string status
  }
  LINE_ITEM {
    int order_id FK
    int product_id FK
    int quantity
  }
  PRODUCT {
    int id PK
    string sku UK
    string title
  }
```

### What to expect

- **Interactive reader view:** published pages show the vector diagram cleanly with hover or focus controls for **Zoom** (25%–400%), **Fit**, **Full screen**, **SVG**, and **4× PNG** export (capped at 3,840 px wide, 4,096 px tall, and ~16.7 megapixels).
- **Existing code blocks:** if a page already contains Mermaid `erDiagram` code blocks, the editor lists them in page order so you can load any block in one click.
- **Drafts, copied pages & theme:** follows Confluence's light or dark theme automatically, saves on drafts, and carries the diagram over when a page is copied (once someone who can edit the new page and open the original opens it).
- **Limits:** up to 50,000 characters per diagram; Confluence's export view includes the diagram's Mermaid source text.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview)

---

## Without an app

1. Paste your `erDiagram` block into the official [Mermaid Live Editor](https://mermaid.live), export it as **SVG** or **PNG**, and upload the image to your Confluence page.
2. Keep the raw `erDiagram` text inside a collapsed **Expand** macro underneath so the next editor can update and re-export it later.

**Trade-off:** every schema change requires leaving Confluence, re-exporting the image, and replacing it on the page.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I create an entity relationship diagram directly in Confluence Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Confluence Cloud does not render entity relationship diagrams from text natively. You can use a zero-egress Forge app such as Mermaid Diagram Studio to write and render Mermaid erDiagram schemas directly on the page, or export a static SVG or PNG from mermaid.live and upload it by hand."
      }
    },
    {
      "@type": "Question",
      "name": "Do database schema names leave our Atlassian site?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Mermaid Diagram Studio bundles Mermaid 12.4.1 inside the Atlassian Forge app, renders in your browser with zero declared outbound network permissions, and stores diagram source in Forge storage on your site."
      }
    },
    {
      "@type": "Question",
      "name": "Can I export an ER diagram from Confluence as an image?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Each diagram exports directly as vector SVG or 4x PNG (capped at 3,840 x 4,096 px). Confluence's export view includes the diagram's Mermaid source text."
      }
    }
  ]
}
</script>
