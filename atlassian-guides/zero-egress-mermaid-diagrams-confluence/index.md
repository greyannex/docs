---
title: "Mermaid diagrams in Confluence Cloud with zero outbound network access"
description: "How to render Mermaid diagrams in Confluence Cloud and Jira Cloud without sending diagram text to external servers, using an Atlassian Forge app with zero egress."
---

# Mermaid diagrams in Confluence Cloud with zero outbound network access

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence Cloud does not render Mermaid diagrams natively — you can keep diagram text on your Atlassian site with a zero-egress Forge macro, or render static images locally by hand.

---

## What zero-egress Atlassian Forge guarantees

**Mermaid Diagram Studio** is built entirely on **Atlassian Forge** with **zero declared outbound network permissions**:

- **Platform-enforced isolation:** Because the app manifest declares no external egress, Atlassian Forge blocks outbound network requests at the platform layer.
- **In-browser rendering:** The official Mermaid library is bundled inside the app package and renders SVG diagrams directly in the user's browser—never sent to an external rendering server or CDN.
- **Site-local persistence:** Saved diagrams are stored in Forge `storage:app` on your own Atlassian site.
- **Strict Mermaid security mode:** Diagrams render with Mermaid's strict security level, refusing `<script>`, `javascript:`, and inline event handlers.

---

## Practical features for Confluence & Jira teams

- **Detect existing Mermaid code blocks:** When opened on a Confluence page or Jira issue, the studio reads the page (`read:page:confluence`, `read:jira-work`) and lists existing `mermaid` code blocks in page order—including blocks inside panels and expands—so you can load them with one click without editing existing page blocks.
- **Full-screen, pan, and 25%–400% zoom:** Built for dense system architecture and sequence diagrams, with automatic light/dark theme support.
- **4x PNG and vector SVG export:** Export slides-ready PNGs (capped at 3,840 px wide, 4,096 px tall, ~16.7 MP so files open reliably) or crisp vector SVGs.
- **20+ Mermaid diagram types:** Flowchart, sequence, state, ER, class, Gantt, pie, user journey, quadrant, requirement, Git graph, C4, mind map, timeline, Sankey, XY chart, block, packet, kanban, architecture, radar, and treemap.

- [Read the full Mermaid Diagram Studio User Guide](../../MERMAID_STUDIO_GUIDE.md)
- [View and install Mermaid Diagram Studio on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643)

---

## Why security reviews flag many diagram apps

Traditional Atlassian Connect apps—and some hybrid Forge apps—run on vendor-hosted servers or call external rendering APIs, external CDNs, or telemetry endpoints. During procurement or infosec review, that triggers vendor risk assessments, Data Processing Agreements, and data-residency questions for architecture diagrams that often contain internal service names and workflows.

---

## Without an app

1. Render Mermaid locally on your own machine (for example with `mermaid-cli` / `mmdc`) so diagram text stays off third-party servers, then upload the resulting **PNG** or **SVG** to Confluence.
2. Keep the raw Mermaid text inside a collapsed **Expand** macro underneath so teammates can edit and re-export it locally.

**Trade-off:** diagram text stays off external rendering servers, but every edit requires re-exporting locally and replacing the image on the page.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Confluence Cloud render Mermaid diagrams natively?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Confluence Cloud stores Mermaid text inside standard code blocks without rendering a diagram. Use a zero-egress Marketplace macro such as Mermaid Diagram Studio to render interactive diagrams inline on your Atlassian site, or render static PNG/SVG images locally on your own machine and upload them."
      }
    },
    {
      "@type": "Question",
      "name": "Does Mermaid Diagram Studio send diagram text to external servers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The Mermaid library is bundled inside the Atlassian Forge app and renders directly in your browser. The app declares zero outbound network permissions and stores diagrams only in Forge storage on your Atlassian site."
      }
    }
  ]
}
</script>
