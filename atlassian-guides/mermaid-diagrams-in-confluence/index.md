---
title: "Mermaid diagrams in Confluence"
description: "How to add flowcharts, sequence diagrams and Gantt charts to Confluence Cloud using Mermaid syntax, with and without a Marketplace app."
---

# Mermaid diagrams in Confluence

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Mermaid lets you write flowcharts, sequence diagrams, ER diagrams, state diagrams and Gantt charts as plain text. Confluence Cloud stores Mermaid text inside a normal code block, **but does not draw the diagram natively**.

Here are two ways to show Mermaid diagrams on a Confluence Cloud page.

---

## Option 1: Without an app (free, static image)

1. Paste your Mermaid code into the official [Mermaid Live Editor](https://mermaid.live) in your browser.
2. Export the result as **PNG** or **SVG** and upload the image onto your Confluence page.
3. Optional: paste the raw Mermaid text into a collapsed **Expand** macro underneath so the next editor can copy, change, and re-export the image later.

**Trade-off:** every change requires leaving Confluence, re-exporting, and replacing the image.

---

## Option 2: Render and edit directly on the page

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
- **Drafts & copied pages:** diagrams save on Confluence drafts and carry over automatically when a page is copied.

![Copied Confluence page dialog showing a diagram preserved automatically](/assets/mermaid_copy_page.png)

- **Export view:** Confluence's export view includes the diagram's Mermaid source text.
- **Theme:** follows Confluence's light or dark theme automatically.
- **Price:** free for up to 10 users, then $0.29/user/month.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643?hosting=cloud&tab=overview) · [Read the zero-egress security overview](/atlassian-guides/zero-egress-mermaid-diagrams-confluence/)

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
        "text": "No. Confluence Cloud stores Mermaid syntax as plain text inside a code block. You can either export an image from an external editor like mermaid.live or use a Marketplace app such as Mermaid Diagram Studio."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to a Mermaid diagram when I copy a Confluence page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With Mermaid Diagram Studio, diagrams are carried over automatically when a page is copied so readers see the diagram right away without re-pasting the source text."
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
