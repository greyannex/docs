---
title: "Paste Markdown with embedded Mermaid blocks into Confluence Cloud"
description: "Why fenced Mermaid blocks stay as plain text when pasting Markdown into Confluence Cloud, and practical ways to handle prose and diagrams together."
---

# Paste Markdown with embedded Mermaid blocks into Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

When you paste Markdown containing fenced ```` ```mermaid ```` blocks into Confluence Cloud, the diagrams stay as plain code text — you can render both with dedicated Forge macros, or paste rendered prose and upload exported diagram images by hand.

---

## Render Markdown and Mermaid with dedicated Forge macros

If you prefer keeping both prose and diagrams editable as text on Confluence Cloud, our two Forge apps handle each part separately with zero declared outbound network permissions:

- **Mermaid Diagram Studio** lists any standard `mermaid` code blocks already on a Confluence page in page order, so you can load and render each diagram directly in the browser without re-pasting from scratch (up to 50,000 characters per diagram; SVG and 4× PNG export up to 3,840 × 4,096 px).
- **Markdown Importer & Viewer for Confluence** renders live Markdown (headings, checklists, callouts, footnotes, tables, and code blocks) inside a page macro, or imports a folder of `.md` files into Confluence as a page tree. *(Honest limit: fenced `mermaid` blocks inside a Markdown Importer & Viewer for Confluence macro stay displayed as code blocks — render diagrams separately with Mermaid Diagram Studio.)*

![Published Confluence Cloud page displaying headings, checklist items, a table, and a dark-mode code block rendered by Markdown Importer & Viewer for Confluence](/assets/markdown_reader_live.png)

### Limits to know up front

- **Markdown Importer & Viewer for Confluence:** up to 300 pages and 2 MB per import; up to 500 pages per `.zip` export; local images are not uploaded automatically yet (`https` image URLs display); links between imported files stay plain text.
- **Mermaid Diagram Studio:** up to 50,000 characters per diagram; Confluence's export view includes the diagram's Mermaid source text.

[Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [Markdown Importer & Viewer for Confluence guide](/MARKDOWN_TREE_GUIDE.html) · [Mermaid on Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview) · [Markdown on Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence?hosting=cloud&tab=overview)

---

## Without an app

1. Render the Markdown locally (for example in VS Code's preview), copy the formatted prose and tables into Confluence, and upload each Mermaid diagram exported as **SVG** or **PNG** via [Mermaid Live Editor](https://mermaid.live) or `mermaid-cli` (`mmdc`).
2. Keep each raw `mermaid` block inside a collapsed **Expand** macro beneath the image so future editors still have editable source on the same page.

**Trade-off:** pasting works well for one-off pages, but you repeat the export/upload step whenever a diagram changes.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why don't embedded Mermaid code blocks render when I paste Markdown into Confluence Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Confluence Cloud does not natively render Mermaid diagrams, so pasted fenced mermaid blocks stay as plain text code blocks. You can render detected code blocks on the page with a Forge macro such as Mermaid Diagram Studio, or export images from mermaid.live or mermaid-cli by hand."
      }
    },
    {
      "@type": "Question",
      "name": "Does Markdown Importer & Viewer for Confluence render embedded Mermaid diagrams automatically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Inside Markdown Importer & Viewer for Confluence's live macro, Mermaid code blocks stay as code blocks. Leave the mermaid block as a standard Confluence code block on the page and load it with Mermaid Diagram Studio to render it as an interactive vector diagram."
      }
    }
  ]
}
</script>
