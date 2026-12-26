---
title: "Mermaid Diagram Studio: diagrams you edit as text in Confluence and Jira"
description: "Write Mermaid on a Confluence page or Jira issue and see the diagram as you type. Finds Mermaid code blocks already on the page. Export as PNG or SVG."
---

# Mermaid Diagram Studio — User Guide

**Edit the diagram by editing the text.** A screenshot of a diagram is out of date the day the system changes, and only the person with the original file can fix it. With this app the diagram is a few lines of Mermaid on the page, so anyone who can edit the page can keep it right.

- See the diagram as you type
- Load Mermaid code blocks that are already on the page
- Download a sharp PNG for slides, or an SVG

[View Mermaid Diagram Studio on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3600170643). No charge for up to 10 users, then $0.29 per user a month.

![Mermaid Diagram Studio](./assets/mermaid_prod_clean.png)

**Works in:** Confluence, and Jira once an admin connects it ([how](#use-it-in-jira)).

Diagrams are drawn in your browser and saved on your own Atlassian site. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Quick start

1. **Confluence:** edit a page, type `/`, and choose **Mermaid Diagram Studio**.
   **Jira:** open an issue and open the **Mermaid Diagram Studio** panel.
2. Pick a template, type Mermaid in the editor, or click a diagram the app found on the page (see below).
3. Click **Save**. Click **Done** to return to the reader view. In Confluence, publish the page as usual.

On a published page, readers see only the diagram at full page width, with zoom, fit, full screen, and export controls on hover or focus. Anyone who can edit the page also sees an **Edit** button to open the editor. If you click **Done** with unsaved changes, the app asks whether to **Save**, **Discard**, or **Keep editing**.

![Mermaid Diagram Studio editor with live preview](./assets/mermaid_editor_light.png)

Each macro and each Jira issue keeps its own diagram, so several macros on one page don't overwrite each other.

```mermaid
flowchart LR
  Request --> Review --> Approve
  Review -->|changes| Request
```

## Use Mermaid code blocks already on the page

When the studio opens, it reads the page or issue it sits on and lists its Mermaid code blocks in page order, including blocks inside panels and expands. A code block counts if its language is `mermaid`, or if it starts with a Mermaid header such as `flowchart`, `sequenceDiagram` or `gantt`. Click a block to load it into the editor.

- **Follow a code block safely:** On Confluence pages, ticking **Follow this code block** tracks that block when the page is edited. If blocks are inserted, reordered, or deleted so the page structure no longer matches, the macro keeps your last good diagram, unticks follow mode, and shows: *"The code blocks on this page changed. Choose the block to follow again."*
- **One-click batch conversion (Confluence):** Click **Convert all Mermaid code blocks on this page** to preview every valid Mermaid code block (non-Mermaid blocks such as Python are excluded). Tick the blocks you want and convert them in a single minor-edit page version (`minorEdit: true`), with a version-conflict check so concurrent edits are never overwritten. In Jira issue panels, the Confluence **Search text** hint and batch conversion button are hidden.

## Find diagrams in Confluence search

Confluence search indexes text stored in a macro's **Search text** setting, not the SVG drawn inside the macro iframe. To make a diagram findable in Confluence search:

1. Save your diagram inside the macro.
2. Edit the Confluence page, select the Mermaid diagram macro, and choose **Search text**.
3. Review the prefilled labels extracted from your diagram (up to 2,000 characters), edit them if you like, and click **Save**.
4. Publish the page. Confluence indexes the saved text when you publish.

![Mermaid Diagram Studio Search text panel showing the changed-diagram notice](./assets/mermaid_search_text_panel.png)

If you later edit the diagram, open **Search text** again — the panel shows *"The diagram has changed since this was saved. Save to update search."* Click **Save** and republish the page to refresh what Confluence search finds.

**Limits:**
- The app can't update Confluence search automatically in the background; you open **Search text** and click **Save** after changing a diagram.
- Diagrams saved inside page templates before this version start empty in that template (templates now get their own diagram).

## View, zoom and export

- **Zoom** from 25% to 400%, click **Fit** to show the whole diagram, drag to pan, and use **Full screen** for large diagrams. Normal scrolling scrolls the page; hold **Ctrl** (or **Cmd** on Mac) and scroll to zoom. On a phone at 100%, one finger scrolls the page.
- **Download PNG** (reads **PNG** in the reader view) at 4x resolution for slides and documents. Very large diagrams are capped at 3,840 px wide, 4,096 px tall and about 16.7 megapixels, so the file always opens.
- **Download SVG** (reads **SVG** in the reader view) for a vector file that stays sharp at any size.
- **Confluence export view:** Confluence's export view includes the diagram's Mermaid source.
- **Theme:** follows light or dark mode, or toggle it yourself.

![Mermaid Diagram Studio reader view in dark mode](./assets/mermaid_reader_dark.png)

## Supported diagram types (Mermaid 12.4.1)

Bundled Mermaid version: **`12.4.1`**.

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

**Public pages:** If your site lets people open this space without signing in (anonymous access), they can see this too, but can't change it. On a page shared with a Confluence public link, Confluence hides all Marketplace apps, including this one.

## Limits

- Diagram source is limited to 50,000 characters.
- Copying a page copies its diagram automatically when someone who can edit the new page and open the original opens it. Diagrams saved before this update must be opened once by someone who can edit the original page first. Visitors who aren't signed in see the diagram after someone who can edit the page has opened it once.
- You can save a diagram on an unpublished Confluence draft page and publish later; the saved diagram stays attached.

![Copied page showing Mermaid diagram preserved independently](./assets/mermaid_copy_page.png)
- Confluence page templates don't copy diagrams yet.
- Restoring an older version of the page doesn't bring back older content in this app. To keep a copy of the diagram image, export PNG or SVG first (or copy the Mermaid text from the editor).

## Use it in Jira

The app works in Confluence as soon as it's installed. To add it to Jira on the same site, an admin opens **admin.atlassian.com → Apps → Connected apps → Connections** and connects Jira. Issues then have a **Mermaid Diagram Studio** panel. Very early installs (version 2.0.0) need updating first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save each diagram on your site. |
| `read:page:confluence`, `read:jira-work` | Read the page or issue the app sits on to find Mermaid code blocks. |
| `write:page:confluence` | Replace selected Mermaid code blocks with Mermaid Studio macros when you explicitly run one-click conversion on a Confluence page. |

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
      "description": "Write Mermaid on a Confluence page or Jira issue and see the diagram as you type. Finds Mermaid code blocks already on the page. Export as PNG or SVG.",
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
