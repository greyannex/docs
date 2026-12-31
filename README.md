# Grey Annex Documentation

Small Jira and Confluence Cloud apps, each built for one job. They run on Atlassian's own servers and can't send your data to outside ones. The website home page is `index.html`; this file is the index on GitHub.

[Browse all Grey Annex apps on Atlassian Marketplace →](https://marketplace.atlassian.com/vendors/94319890)

## Apps

| App | Works in | What it does | Guide | Marketplace |
| --- | --- | --- | --- | --- |
| Mermaid Diagram Studio | Confluence, Jira | Diagrams you edit as text, with a live preview and PNG or SVG export. Finds Mermaid code blocks already on the page. | [Guide](./MERMAID_STUDIO_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/3600170643) |
| Markdown Tree Studio | Confluence | Turns a folder of Markdown files into a page tree, exports pages back to Markdown, and shows Markdown on any page. | [Guide](./MARKDOWN_TREE_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/888871919) |
| Bulk Label Governance | Jira | Renames, merges and removes Jira labels on every issue that has them. Preview first, undo after. | [Guide](./LABEL_GOVERNANCE_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/3718507517) |
| Alert Dispatch Studio | Jira | Turns alerts from a tool or script into Jira issues and skips repeats of the same alert. | [Guide](./WEBHOOK_ROUTER_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/1292132725) |
| CSV & JSON Table Studio | Confluence, Jira | Turns a CSV or JSON export into a table people can sort, filter and download, with sums and averages. | [Guide](./CSV_JSON_TABLE_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/3191391252) |
| Glossary & Acronym Dictionary | Confluence, Jira | One searchable list of terms and acronyms for a whole space or project, shown on any page. | [Guide](./GLOSSARY_STUDIO_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/914155324) |
| Inactive User & License Seat Optimizer | Jira, Confluence (admin) | Shows who has stopped signing in and what their seats cost. It never removes anyone. | [Guide](./INACTIVE_SEAT_AUDITOR_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/1585311534) |
| Rich Text Notes, Links & Countdown Gadget | Jira | Formatted notes, quick links or a countdown on a Jira dashboard, with tasks, saved versions and no outside requests. | [Guide](./DASHBOARD_NOTES_GUIDE.md) | [Install](https://marketplace.atlassian.com/apps/2696200831) |
| Docs-as-Code Sync | Confluence | Publishes Markdown from Git to a Confluence page tree from your CI pipeline, skipping unchanged files and marking every synced page. | [Guide](./DOCS_AS_CODE_SYNC_GUIDE.md) | — |
| Team Calendar & Leave Planner | Confluence | Shared leave, on-call and release calendars for each space, with a Who's away strip, repeating events, a page macro and .ics/.csv import and export. | [Guide](./TEAM_CALENDAR_GUIDE.md) | — |
| Table Grid Field | Jira | A table field with your own columns, filled in on work items, create and transition screens and portal request forms, with totals, calculated columns, paste and CSV import, and JQL search. | [Guide](./TABLE_GRID_FIELD_GUIDE.md) | — |
| Field Data Dictionary | Jira | One catalog of every custom field with last-used dates, screens and contexts, signals for unused and duplicate fields, and an owner, purpose and classification for each, exported as CSV or a Confluence table. Read-only: it never changes Jira. | [Guide](./FIELD_DATA_DICTIONARY_GUIDE.md) | — |
| Page Accessibility Checker (WCAG) | Confluence | Checks a space's pages (up to 5,000, except pages you exclude) against automated WCAG 2.1 AA checks (alt text, headings, tables, lists typed by hand, link text, contrast, titles, videos), says how to fix each finding, and keeps a dated report with accepted exceptions to download as CSV or an evidence page. Read-only: it never changes your pages. | [Guide](./PAGE_ACCESSIBILITY_CHECKER_GUIDE.md) | — |
| User Macro Rebuilder | Confluence | Brings Data Center user macros to Cloud: paste the template as it is, see what Cloud can't run, preview it, insert it on pages, and find the pages that still use the old macro. | [Guide](./USER_MACRO_REBUILDER_GUIDE.md) | — |

## Screenshots

| | |
| --- | --- |
| ![Mermaid Diagram Studio](./assets/mermaid_prod_clean.png) | ![Markdown Tree Studio](./assets/markdown_tree_prod_clean.png) |
| ![Label Governance](./assets/label_governance_prod_clean.png) | ![Alert Dispatch Studio](./assets/webhook_router_prod_clean.png) |
| ![CSV & JSON Table Studio](./assets/table_studio_prod_clean.png) | ![Glossary & Acronym Dictionary](./assets/glossary_studio_prod_clean.png) |
| ![License Seat Optimizer](./assets/seat_auditor_prod_clean.png) | ![Rich Text Notes, Links & Countdown Gadget](./assets/dashboard_notes_prod_clean.png) |

## How we handle your data

- **No outbound network access.** No app declares external egress, so Forge blocks calls to outside servers.
- **No accounts elsewhere.** Nothing to sign up for outside Atlassian.
- **No personal data stored.** No app stores Atlassian account IDs, names or email addresses.
- **No outside scripts.** Every library ships inside the app.

Each guide lists the app's permissions and why it needs them. The [Privacy Policy](./PRIVACY.md) lists exactly what each app stores.

## JetBrains IDE Tools

| Tool | Works in | What it does | Guide |
| --- | --- | --- | --- |
| EnvMatrix | All JetBrains IDEs (`2025.1+`) | 100% local N-file `.env*`, Docker, YAML, Properties & GitHub Actions drift matrix, code-reference scan, Secret Guard, pre-commit blocker, `.envmatrix.yml` team policy & SARIF export. | [Guide](./envmatrix/) · [Privacy](./envmatrix/privacy/) · [EULA](./envmatrix/eula/) |
| AgentCurtain | Companion IDE Tool | Audits workspace secrets and config files exposed to AI coding assistants across `.aiexclude`, `.cursorignore`, `.claudeignore`, and `.copilotignore`. | [Overview](./ai-guard/) |

## Guides

- [How to bulk rename, merge, or delete Jira Cloud labels safely](./atlassian-guides/bulk-rename-merge-jira-labels/)
- [How to add text, links or notes to a Jira Cloud dashboard](./atlassian-guides/text-gadget-jira-cloud-dashboard/)
- [Mermaid diagrams in Confluence Cloud with zero outbound network access](./atlassian-guides/zero-egress-mermaid-diagrams-confluence/)
- [Shopify script tags stop on March 1, 2027: how to check which apps on a store will break](./shopify-script-tags/)
- [Which Shopify apps still load through script tags? 278 stores tracked to the March 1, 2027 cutoff](./shopify-script-tags/which-apps-still-use-script-tags/)
- [Which AI crawlers do news sites block? 57 major publishers' robots.txt](./ai-crawlers/news-sites/)

## Policies and help

- [Support](./SUPPORT.md)
- [Privacy Policy](./PRIVACY.md)
- [Terms of Use](./TERMS.md)
- [Security Policy](./SECURITY.md)
- [llms.txt](./llms.txt) (AI-readable index)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Grey Annex",
  "url": "https://greyannex.com",
  "sameAs": [
    "https://marketplace.atlassian.com/vendors/94319890",
    "https://github.com/greyannex"
  ]
}
</script>
