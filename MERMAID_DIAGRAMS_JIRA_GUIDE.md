---
title: "Mermaid Diagram Studio for Jira: vector diagrams in Jira issue panels"
description: "Write and preview Mermaid diagrams directly inside Jira Cloud issues with zero outbound network access and no Confluence required."
---

# Mermaid Diagram Studio for Jira — User Guide

**Add editable vector Mermaid diagrams directly inside Jira Cloud issues — no Confluence required.** Write Mermaid text in the issue panel, preview it live, zoom or download as SVG, and share it with everyone who can view the issue.

- Jira-only issue panel (`jira:issuePanel`) — no Confluence license or scopes required
- Detects Mermaid code blocks already in the issue description
- Follows Jira's light or dark theme automatically, with manual toggle and SVG export

No charge for up to 10 users, then $0.29 per user a month. *(Listing draft prepared; not yet submitted for Atlassian review.)*

**Works in:** Jira Cloud.

Diagrams are drawn in your browser and saved on your own Atlassian site. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Quick start

1. Open any Jira issue and open the **Mermaid Diagram Studio for Jira** panel.
2. Click **Edit**, choose a template (**Architecture**, **Sign-in flow**, or **Issue workflow**), type Mermaid source, or load a Mermaid code block detected in the issue description.
3. Click **Save**, then **Done** to return to the reader view.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save one Mermaid diagram per Jira issue panel on your site. |
| `read:jira-work` | Read the issue description to find Mermaid code blocks and verify edit permission before saving. |

## Security & Limits

- Zero Confluence scopes, zero write scopes, and zero outbound network access.
- Diagrams render in your browser with Mermaid's strict security level (`<script>`, `javascript:`, inline event handlers, and `<foreignObject>` are blocked).
- Diagrams live in the dedicated issue panel (the app does not auto-render Mermaid code blocks inside Jira issue descriptions or comments).
- Up to 50,000 characters per diagram source; title up to 200 characters; description up to 1,000 characters.

## FAQ

**Do we need Confluence?** No. **Mermaid Diagram Studio for Jira** is built exclusively for Jira Cloud issues.

**What happens if the licence lapses?** Saved diagrams remain visible in read-only mode; saving requires an active licence or trial.
