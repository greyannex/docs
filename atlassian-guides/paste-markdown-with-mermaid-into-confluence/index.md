---
title: "Paste Markdown with embedded Mermaid blocks into Confluence Cloud"
description: "Why fenced Mermaid blocks stay as plain text when pasting Markdown into Confluence Cloud, and practical ways to handle prose and diagrams together."
---

# Paste Markdown with embedded Mermaid blocks into Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

When you paste Markdown that includes fenced ```` ```mermaid ```` blocks into Confluence Cloud, Confluence converts headings, lists, and tables, but keeps the Mermaid blocks as plain code text.

Here are two ways to handle mixed Markdown + Mermaid documents cleanly.

---

## Option 1: Without an app

Two straightforward workflows work out of the box:

1. **Preview locally, then paste prose + image:** render the Markdown in your editor (for example, VS Code's Markdown preview), copy the formatted prose and tables into Confluence, export each Mermaid diagram as **SVG** or **PNG** via [Mermaid Live Editor](https://mermaid.live) or `mermaid-cli` (`mmdc`), and upload the images beside the text.
2. **Keep the source in a code block:** leave each fenced `mermaid` block inside a collapsed **Expand** macro beneath the image so future editors still have editable diagram source on the same page.

**Trade-off:** pasting works well for one-off pages, but you repeat the export/upload step whenever a diagram changes.

---

## Option 2: Render Markdown and Mermaid with dedicated Forge macros

If you prefer keeping both prose and diagrams editable as text on Confluence Cloud, our two Forge apps handle each part separately with zero declared outbound network permissions:

- **Mermaid Diagram Studio** lists any standard `mermaid` code blocks already on a Confluence page in page order, so you can load and render each diagram directly in the browser without re-pasting from scratch (up to 50,000 characters per diagram; SVG and 4× PNG export up to 3,840 × 4,096 px).
- **Markdown Tree Studio** renders live Markdown (headings, checklists, callouts, footnotes, tables, and code blocks) inside a page macro, or imports a folder of `.md` files into Confluence as a page tree. *(Honest limit: fenced `mermaid` blocks inside a Markdown Tree Studio macro stay displayed as code blocks — render diagrams separately with Mermaid Diagram Studio.)*

![Published Confluence Cloud page displaying headings, checklist items, a table, and a dark-mode code block rendered by Markdown Tree Studio](/assets/markdown_reader_live.png)

### Limits to know up front

- **Markdown Tree Studio:** up to 300 pages and 2 MB per import; up to 500 pages per `.zip` export; local images are not uploaded automatically yet (`https` image URLs display); links between imported files stay plain text.
- **Mermaid Diagram Studio:** up to 50,000 characters per diagram; Confluence's export view includes the diagram's Mermaid source text.

[Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [Markdown Tree Studio guide](/MARKDOWN_TREE_GUIDE.html) · [Mermaid on Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview) · [Markdown on Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-tree-studio?hosting=cloud&tab=overview)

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
        "text": "Confluence Cloud does not natively render Mermaid diagrams, so pasted fenced mermaid blocks stay as plain text code blocks. You can export images from mermaid.live or mermaid-cli, or render detected code blocks on the page with a Forge macro such as Mermaid Diagram Studio."
      }
    },
    {
      "@type": "Question",
      "name": "Does Markdown Tree Studio render embedded Mermaid diagrams automatically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Inside Markdown Tree Studio's live macro, Mermaid code blocks stay as code blocks. Leave the mermaid block as a standard Confluence code block on the page and load it with Mermaid Diagram Studio to render it as an interactive vector diagram."
      }
    }
  ]
}
</script>
