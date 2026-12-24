---
title: "Keep Mermaid diagrams editable as text in Confluence Cloud"
description: "Why Mermaid diagrams imported as shapes stop being editable as text, and how to keep diagrams editable as plain Mermaid source in Confluence Cloud."
---

# Keep Mermaid diagrams editable as text in Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Some diagram tools let you import Mermaid syntax once and convert it into visual shapes on a canvas. That makes it easy to drag boxes around, but once the diagram is stored as shapes you are editing the shapes rather than the original Mermaid text.

Here are two ways to keep diagrams cleanly editable as Mermaid source.

---

## Option 1: Keep the source text alongside the diagram (no extra app needed)

If you use a shape-based diagram tool or static exported images:

1. Save a copy of the original Mermaid source text inside a collapsed **Expand** macro directly beneath the diagram (or attach a `.mmd` file to the same page).
2. Whenever the diagram needs an update, edit the saved Mermaid text in one place and re-import or re-export the updated diagram.
3. Put a short note next to the diagram naming which copy is authoritative so teammates don't edit the shapes in one place and the text in another.

**Trade-off:** you keep the source safe, but you still maintain two copies (the diagram and its text source) and re-import manually after edits.

---

## Option 2: Store the diagram strictly as editable Mermaid text

**Mermaid Diagram Studio** stores the plain Mermaid source directly on Atlassian Forge instead of converting it to static shapes. Every time you open **Edit**, you change the exact Mermaid text and see the rendered vector diagram update live.

![Mermaid Diagram Studio reader view showing a crisp vector flowchart in dark mode with Zoom, Fit, Full screen, SVG, and PNG export controls](/assets/mermaid_reader_dark.png)

### What to expect

- **Single source of truth:** only the Mermaid text is saved, so editing a label or adding a node takes a single line change with no shape alignment.
- **Zero external egress:** bundled Mermaid renders directly in your browser on Atlassian Forge with zero declared outbound network permissions.
- **Reader view & export:** published pages show the diagram cleanly with **Zoom**, **Fit**, **Full screen**, **SVG**, and **4× PNG** export (up to 3,840 × 4,096 px).
- **Theme, drafts & page copies:** follows Confluence's light or dark theme automatically, saves on drafts, and copies the diagram to a copied page once someone who can edit that page opens it.
- **Limits:** up to 50,000 characters per diagram; Confluence's export view shows the Mermaid source text.

[Read the full Mermaid Diagram Studio guide](/MERMAID_STUDIO_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643/mermaid-diagram-studio?hosting=cloud&tab=overview)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why can't I re-edit Mermaid syntax after importing it into a shape-based diagram?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When a tool converts Mermaid text into canvas shapes, the diagram is stored as shapes rather than Mermaid source code. Keep the original Mermaid text in a collapsed Expand macro or .mmd attachment so you can revise and re-import it, or use a text-based Mermaid macro that stores the Mermaid source directly."
      }
    },
    {
      "@type": "Question",
      "name": "How do I keep Mermaid diagrams editable as text in Confluence Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Store the Mermaid source directly inside a text-based Mermaid macro such as Mermaid Diagram Studio, which keeps the plain text source and re-renders the vector diagram whenever you edit."
      }
    }
  ]
}
</script>
