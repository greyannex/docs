---
title: "Mermaid diagrams in Confluence"
description: "How to add flowcharts, sequence diagrams and Gantt charts to Confluence Cloud using Mermaid syntax, with and without a Marketplace app."
---

# Mermaid diagrams in Confluence

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence Cloud stores Mermaid text in a code block but does not draw the diagram natively — you can render and edit diagrams directly on the page with a Forge macro, or export static images by hand.

---

## Render and edit directly on the page

If your team updates diagrams often, **Mermaid Diagram Studio** renders Mermaid inside Confluence Cloud pages (and Jira Cloud issues) with live preview as you type. It runs on Atlassian Forge with **zero declared outbound network permissions**, so the bundled Mermaid library renders directly in the browser and diagram text stays on your Atlassian site.

![Mermaid Diagram Studio editor on a light Confluence page showing live preview alongside Mermaid source](/assets/mermaid_editor_light.png)

### Working example you can paste

```mermaid
flowchart LR
  C([Customer]) --> W[Web app]
  W --> API[Orders API]
  API --> Auth{Signed in?}
  Auth -->|yes| DB[(Orders DB)]
  Auth -->|no| SSO[Sign-in service]
  API --> Q[[Event queue]]
  Q --> R[Reporting]
```

### What happens on the published page

- **Reader view:** published pages show the clean vector diagram at full width with no editor box. Hover or focus the diagram for **Zoom**, **Fit**, **Full screen**, **SVG** and **4× PNG** export (capped at 3,840 × 4,096 px).
- **Existing code blocks:** if a page already contains Mermaid code blocks, the editor lists them in page order so you can load any block in one click.
- **Drafts & copied pages:** diagrams save on Confluence drafts and copy to a copied page once someone who can edit that page opens it.

![Copied Confluence page dialog showing a diagram preserved automatically](/assets/mermaid_copy_page.png)

- **Export view:** Confluence's export view includes the diagram's Mermaid source text.
- **Theme:** follows Confluence's light or dark theme automatically.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643?hosting=cloud&tab=overview) · [Read the zero-egress security overview](/atlassian-guides/zero-egress-mermaid-diagrams-confluence/)

---

## Without an app

1. Paste your Mermaid code into the official [Mermaid Live Editor](https://mermaid.live), export it as **PNG** or **SVG**, and upload the image onto your Confluence page.
2. Optional: paste the raw Mermaid text into a collapsed **Expand** macro underneath so the next editor can update and re-export it later.

**Trade-off:** every change requires leaving Confluence, re-exporting, and replacing the image.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Confluence Cloud render Mermaid code blocks natively?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Confluence Cloud stores Mermaid syntax as plain text inside a code block. You can use a Marketplace app such as Mermaid Diagram Studio to render and edit diagrams on the page, or export a static image from an external editor like mermaid.live."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to a Mermaid diagram when I copy a Confluence page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With Mermaid Diagram Studio, a copied page gets its diagram once someone who can edit it opens the page so readers see the diagram right away without re-pasting the source text."
      }
    },
    {
      "@type": "Question",
      "name": "Can Mermaid diagrams be exported from Confluence?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each diagram can be exported directly as vector SVG or 4x PNG (up to 3,840 x 4,096 px). Confluence's export view includes the diagram's Mermaid source text."
      }
    }
  ]
}
</script>
