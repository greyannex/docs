---
title: "Mermaid diagrams in Jira Cloud issues (no Confluence required)"
description: "How to add editable vector Mermaid diagrams directly inside Jira Cloud issue panels without buying or installing Confluence."
---

# Mermaid diagrams in Jira Cloud issues

**Published by Grey Annex (`https://greyannex.com`) · December 2026** *(Hold until Mermaid Diagram Studio for Jira listing is public.)*

Jira Cloud doesn't render Mermaid diagrams natively inside issue descriptions or panels. If your team uses Jira without Confluence, **Mermaid Diagram Studio for Jira** adds a lightweight, Jira-only issue panel (`jira:issuePanel`) with zero outbound network access and no Confluence license required.

## Add a diagram to any Jira issue

1. Open the Jira issue and launch the **Mermaid Diagram Studio for Jira** panel.
2. Click **Edit**, choose a built-in template (**Architecture**, **Sign-in flow**, or **Issue workflow**), write Mermaid text, or load a Mermaid code block already in the issue description.
3. Click **Save**, then **Done**. Everyone who can view the issue sees the rendered vector diagram, follows Jira's light or dark mode automatically, and can zoom or download the SVG.

## Why a dedicated Jira-only app?

- **Minimal permissions:** Requests only `storage:app` and `read:jira-work` — zero Confluence scopes and zero write scopes.
- **Zero external egress:** Mermaid renders directly in your browser on Atlassian Forge, preserving **Runs on Atlassian** eligibility.
- **Simple pricing:** Free up to 10 users, then `$0.29` per user a month.
- **Note:** Diagrams live in the dedicated issue panel (the app does not auto-render Mermaid code blocks inside Jira descriptions or comments).

[Read the Mermaid Diagram Studio for Jira guide](/MERMAID_DIAGRAMS_JIRA_GUIDE.html)
