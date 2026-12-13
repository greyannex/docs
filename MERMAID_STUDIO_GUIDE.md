---
title: "Mermaid Diagram Studio — Confluence & Jira Forge App Guide"
description: "Zero-egress Atlassian Forge app that renders sharp, zoomable Mermaid diagrams in Confluence Cloud and Jira Cloud with 4x PNG/SVG export."
---

# Mermaid Diagram Studio — User Guide

**Works in:** Confluence (macro — primary/required product), plus optional Jira on the same site (issue panel, enabled in Cross-Product App release `v3.2.0+` by connecting Jira under *admin.atlassian.com → Apps → Connected apps → Connections*; initial `v2.0.0` installations run standalone in Confluence)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. Diagrams render in your browser and are saved in Forge storage on your own site.
**Atlassian Marketplace:** [View and install Mermaid Diagram Studio on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643)

Mermaid Diagram Studio turns Mermaid text into sharp, zoomable SVG diagrams inside Confluence pages and Jira issues. It uses the official Mermaid library, bundled with the app, so nothing is fetched from the internet.

![Mermaid Diagram Studio](./assets/mermaid_prod_clean.png)

---

## Quick start

1. **Confluence:** edit a page, type `/`, and choose **Mermaid Diagram Studio**.
   **Jira:** open an issue and open the **Mermaid Diagram Studio** panel.
2. Pick a template, type Mermaid in the editor, or click a diagram the app found on the page (see below).
3. Click **Save**. In Confluence, publish the page as usual.

Each macro and each Jira issue keeps its own diagram, so several macros on one page don't overwrite each other.

```mermaid
flowchart LR
  Request --> Review --> Approve
  Review -->|changes| Request
```

## Use Mermaid code blocks already on the page

When the studio opens, it reads the page or issue it sits on and lists its Mermaid code blocks in page order, including blocks inside panels and expands. A code block counts if its language is `mermaid`, or if it starts with a Mermaid header such as `flowchart`, `sequenceDiagram` or `gantt`. Click a block to load it into the editor.

## View, zoom and export

- **Zoom** from 25% to 400%, drag to pan, and use **Full screen** for large diagrams.
- **Export PNG** at 4x resolution for slides and documents. Very large diagrams are capped at 3,840 px wide, 4,096 px tall and about 16.7 megapixels, so the file always opens.
- **Export SVG** for a vector file that stays sharp at any size.
- **Theme:** follows light or dark mode, or toggle it yourself.

## Supported diagram types

Flowchart (`flowchart`, `graph`), sequence, state, entity relationship, class, Gantt, pie, user journey, quadrant, requirement, Git graph, C4 (context, container, component, dynamic, deployment), mind map, timeline, Sankey, XY chart, block, packet, kanban, architecture, radar and treemap.

## Messages you may see

| Banner | Meaning | What to do |
| --- | --- | --- |
| Amber, with a line number | The Mermaid text has a syntax error. Your last good diagram stays on screen. | Fix the line shown. |
| Amber, "limited to 50,000 characters" | The diagram source is too long. | Split it into smaller diagrams. |
| Amber, licence message | The licence or trial is not active. Saved diagrams still display, read-only. | Ask your site admin to renew. |
| Red | Something unexpected failed. | Reload. If it keeps happening, contact [support](./SUPPORT.md) with the message text. |

## Security

Diagrams render with Mermaid's strict security level, so they cannot run scripts or click handlers. Source containing `<script>`, `javascript:` or inline event handlers is refused.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save each diagram on your site. |
| `read:page:confluence`, `read:jira-work` | Read the page or issue the app sits on to find Mermaid code blocks. The app never edits them. |

## FAQ

**Does diagram text leave our site?** No. Rendering happens in your browser, and diagrams are stored in Forge storage on your site.

**What happens if the licence lapses?** Saved diagrams still display. Saving changes needs an active licence or trial.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Mermaid Diagram Studio",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Atlassian Confluence Cloud, Atlassian Jira Cloud",
      "url": "https://greyannex.com/MERMAID_STUDIO_GUIDE.html",
      "installUrl": "https://marketplace.atlassian.com/apps/3600170643",
      "description": "Zero-egress Atlassian Forge app that turns Mermaid text into sharp, zoomable SVG diagrams inside Confluence Cloud pages and Jira Cloud issues with 4x PNG and SVG export.",
      "publisher": {
        "@type": "Organization",
        "name": "Grey Annex",
        "url": "https://greyannex.com"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does diagram text leave our site?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Rendering happens in your browser, and diagrams are stored in Forge storage on your site."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the licence lapses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Saved diagrams still display. Saving changes needs an active licence or trial."
          }
        }
      ]
    }
  ]
}
</script>
