---
title: "Auto-convert pasted Mermaid code blocks in Confluence Cloud"
description: "How to turn existing Mermaid code blocks on a Confluence Cloud page into rendered diagrams, with and without a Marketplace app."
---

# Auto-convert pasted Mermaid code blocks in Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

When you paste fenced `mermaid` code blocks into Confluence Cloud, Confluence stores them as syntax-highlighted text — it does not render them into diagrams automatically.

Here are two ways to handle pages that already have Mermaid code blocks.

---

## Option 1: Without an app (keep the code block alongside an image)

1. Copy the Mermaid text out of the code block and paste it into the official [Mermaid Live Editor](https://mermaid.live).
2. Export the rendered diagram as **SVG** or **PNG** and upload that image onto the Confluence page directly above the code block.
3. Move the original code block inside a collapsed **Expand** macro underneath so the source text stays editable for the next person who updates the diagram.

**Trade-off:** Confluence still won't re-render the diagram automatically when someone edits the code block; you repeat the export step after each change.

---

## Option 2: Load existing code blocks directly on the page

If you already have pages with Mermaid code blocks and don't want to delete them or export images by hand, **Mermaid Diagram Studio** detects existing `mermaid` code blocks on the current Confluence page and lists them in page order inside the editor. You can load any block in one click and render it directly in the browser.

![Mermaid Diagram Studio editor on a light Confluence page showing the Mermaid code blocks panel, editable source, and live vector preview](/assets/mermaid_editor_light.png)

### What to expect

- **Existing blocks preserved:** loading a code block copies its syntax into the macro without deleting the original block until you choose to remove it.
- **No external rendering service:** runs on Atlassian Forge with zero declared outbound network permissions; the bundled Mermaid library renders client-side in your browser.
- **Reader view & export:** published pages show the vector diagram at full width with hover controls for **Zoom**, **Fit**, **Full screen**, **SVG**, and **4× PNG** export (capped at 3,840 × 4,096 px).
- **Theme & drafts:** follows Confluence's light or dark theme automatically, saves on drafts, and copies the diagram to a copied page once someone who can edit that page opens it.
- **Limits:** up to 50,000 characters per diagram; Confluence's export view includes the diagram's Mermaid source text.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Confluence Cloud automatically convert pasted Mermaid code blocks into diagrams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Confluence Cloud keeps pasted Mermaid syntax as plain text inside a code block. You can export an SVG or PNG from mermaid.live, or use a Forge app like Mermaid Diagram Studio to detect existing mermaid code blocks on the page and render them in one click."
      }
    },
    {
      "@type": "Question",
      "name": "Does loading a code block delete the original text?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With Mermaid Diagram Studio, loading a detected code block copies its text into the diagram editor without deleting the original code block from your page."
      }
    }
  ]
}
</script>
