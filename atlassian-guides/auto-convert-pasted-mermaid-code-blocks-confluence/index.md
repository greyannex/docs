---
title: "Auto-convert pasted Mermaid code blocks in Confluence Cloud"
description: "How to turn existing Mermaid code blocks on a Confluence Cloud page into rendered diagrams, with and without a Marketplace app."
---

# Auto-convert pasted Mermaid code blocks in Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence doesn't render pasted `mermaid` code blocks on its own — you can convert selected Mermaid code blocks into rendered diagram macros in one click (in a single minor-edit page version), or export static images by hand.

---

## One-click batch conversion on Confluence pages

If you already have pages with Mermaid code blocks and don't want to delete them or export images by hand, **Mermaid Diagram Studio** detects existing `mermaid` code blocks on the current Confluence page and lists them in page order inside the editor. You can load a single block or click **Convert all Mermaid code blocks on this page** to preview every valid Mermaid block (non-Mermaid blocks such as Python are excluded), tick the blocks you want, and convert them in one `minorEdit` page update with version-conflict protection. *(Hold until Mermaid Diagram Studio 4.x is released to production.)*

![Mermaid Diagram Studio editor on a light Confluence page showing the Mermaid code blocks panel, editable source, and live vector preview](/assets/mermaid_editor_light.png)

### What to expect

- **Existing blocks preserved:** loading a code block copies its syntax into the macro without deleting the original block until you choose to remove it.
- **No external rendering service:** runs on Atlassian Forge with zero declared outbound network permissions; the bundled Mermaid library renders client-side in your browser.
- **Reader view & export:** published pages show the vector diagram at full width with hover controls for **Zoom**, **Fit**, **Full screen**, **SVG**, and **4× PNG** export (capped at 3,840 × 4,096 px).
- **Theme & drafts:** follows Confluence's light or dark theme automatically, saves on drafts, and copies the diagram to a copied page once someone who can edit that page opens it.
- **Limits:** up to 50,000 characters per diagram; Confluence's export view includes the diagram's Mermaid source text.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview)

---

## Without an app

1. Copy the Mermaid text into the official [Mermaid Live Editor](https://mermaid.live), export it as **SVG** or **PNG**, and upload that image above the code block.
2. Move the original code block into a collapsed **Expand** macro underneath so the source stays editable.

**Trade-off:** Confluence still won't re-render the diagram automatically when someone edits the code block; you repeat the export step after each change.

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
        "text": "No. Confluence Cloud keeps pasted Mermaid syntax as plain text inside a code block. You can use a Forge app like Mermaid Diagram Studio to detect existing mermaid code blocks on the page and render them in one click, or export an SVG or PNG from mermaid.live by hand."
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
