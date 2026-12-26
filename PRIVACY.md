# Privacy Policy — Grey Annex

**Effective:** December 25, 2026
**Publisher:** Grey Annex

Our apps run entirely on Atlassian's Forge platform. They keep their data in your Atlassian site's app storage and send nothing to us or to anyone else. We cannot see your data.

This policy covers the apps Grey Annex publishes on the Atlassian Marketplace: Mermaid Diagram Studio, Mermaid Diagrams for Jira, Markdown Tree Studio, Bulk Label Governance, Alert Dispatch Studio, CSV & JSON Table Studio, Glossary & Acronym Dictionary, the License Seat Optimizer (Inactive User Auditor), the Rich Text Notes, Links & Countdown Gadget, Docs-as-Code Sync, Team Calendar & Leave Planner, Table Grid Field, Field Data Dictionary, Page Accessibility Checker (WCAG), User Macro Rebuilder, and Legacy Content Unwrapper. It does not cover Atlassian's own products, which are governed by [Atlassian's Privacy Policy](https://www.atlassian.com/legal/privacy-policy). It also does not cover outside services you set up to send webhooks to Alert Dispatch Studio.

## What each app stores

Each app keeps only what it needs, in the Forge app storage of the site where it is installed. Some apps also keep an unsaved draft, preferences, or a small usage count in your own browser's local storage; these never leave your device. The count lets an app ask once, after real use, whether you would like to review it on the Marketplace, and never ask again.

| App | Stored in app storage | Kept only in your browser |
| --- | --- | --- |
| Mermaid Diagram Studio | The diagram source, its type and the time it was saved, for each macro or Jira issue; when you turn on **Follow this code block**, the followed block's position and first line fingerprint. When you use one-click conversion, selected Mermaid code blocks on that Confluence page are replaced with diagram macros in a single minor edit. | Your unsaved draft and the last diagram you edited. |
| Mermaid Diagrams for Jira | The diagram source, its type and the time it was saved, for each Jira issue panel. | Your unsaved draft. |
| Markdown Tree Studio | The Markdown of each live macro. For imports and exports in progress: the target space and parent page, page titles, file paths, local picture paths while an import runs, and the IDs of pages created or queued. Local image files referenced by imported Markdown are uploaded directly from your browser as Confluence attachments on the created pages (never sent outside Atlassian). File contents pass through while a page is created or exported, but are not kept. | Your unsaved macro draft. |
| Label Governance | A journal of the 25 most recent label runs: the operation, the labels involved, counts, status, and for each changed issue its ID, key and labels before and after (used for undo). | Your unsent operation draft. |
| Alert Dispatch Studio | Your settings (project, issue type, field paths, priority mapping, labels); the secret webhook token; the last 50 delivery results (time, outcome, issue key, a short reason); and hashed duplicate-check fingerprints, which expire after your dedupe window (at most 7 days). | Your unsaved settings draft. |
| CSV & JSON Table Studio | The table data and its sort and filter, for each macro or Jira issue. | Your unsaved draft. |
| Glossary & Acronym Dictionary | The glossary terms, acronyms, categories, definitions and owner-team text, for each Confluence space or Jira project, plus an optional company-wide source space key pointer (`glossary-studio:v2:company:config`) when a space admin links a shared space. | Your unsaved draft. |
| License Seat Optimizer | Your seat cost, dormancy threshold, and the totals of the last audit (user counts, dormant count, savings). The user list from your CSV (and any browser-only comparison) is read in your browser and is not stored or transmitted. | Your "never flag" list and column preferences. |
| Rich Text Notes, Links & Countdown Gadget | The text, links or countdown settings of each gadget, the last 5 saved versions of each gadget with the time each was saved, the images used by each gadget's last 5 saved versions (up to 6 per version), and the ID of the dashboard it was last saved on. No author or account is recorded. | Your unsaved draft. |
| Docs-as-Code Sync | Up to 10 sync targets (space, parent page, settings); a hash of each sync token, never the token itself; which repository file maps to which page; a marker on each synced page (repository, path, commit and time); which sync run is in progress and the Markdown files of a sync in progress, deleted when it ends or after 24 hours; and the last 50 sync results. | Your unsaved target form. |
| Team Calendar & Leave Planner | For each space: calendar names, colours and event types; events you add, including any names typed into them (in **Who**, the title or notes); repeating events; per calendar, the months that hold events, a count of events per type and up to 200 recent names typed into **Who** (for suggestions); records of finished import batches; and the display options of each calendar macro. No author or account is recorded. | Your view, week start and filters; your unsaved event; and how far an unfinished import got. |
| Table Grid Field | Only column templates saved by Jira admins: each template's name, columns (names, types, options and defaults) and row limit. The tables themselves are stored by Jira in the work item's field, not by the app. No author or account is recorded. | Your unsaved table. |
| Field Data Dictionary | A catalog of custom field names, types and usage counts read from Jira (each field's id, last-used date, screen and context counts, and whether it is locked); the progress of the current catalog refresh, and the pages read so far, deleted when the refresh ends; the dictionary entries you write (description, owner as typed, classification, allowed-values note, links, status and retire-by date) with the time each was last saved; and your settings (unused-after days and the many-contexts threshold). No author or account is recorded. | Your unsaved entry, and your last search, filter and sort. |
| Page Accessibility Checker (WCAG) | For each space: the latest report: page ids, titles, version numbers and short excerpts of failing elements (for example an image's alt text, a heading's text, a link's text or a colour pair), with where each sits on its page; progress of a running scan, and the results checked so far, deleted when the scan ends or is cancelled; accepted exceptions and the reasons typed for them, with an optional end date and the time each was made; excluded pages and extra link phrases of each space; and counts from the last 12 scans. **Check page** stores nothing. No author or account is recorded. | Your unsaved exception reason. |
| User Macro Rebuilder | Your rebuilt macro definitions (name, title, description, body setting and template) and the list of rebuilt macros; the last 5 usage scans (page titles and IDs), with each found page's space key and the macro names searched for; and the last 50 definition changes (what changed and when), each naming the macro and whether it was saved or deleted. No author or account is recorded. The values typed into a macro on a page are saved in that page by Confluence, not by the app. | Your unsaved macro edit and your unsaved macro settings. |
| Legacy Content Unwrapper | For each space: the latest space scan list of pages holding legacy content macros (page IDs, version numbers, and wrapper counts — no page titles or bodies) and the last 10 unwrap runs (page IDs, version numbers, and counts). Page titles are looked up live as the viewer when displayed or exported. No author or account is recorded. | Your last previewed page ID. |

**Alert Dispatch Studio:** the app does not store a delivery's content. It does copy the summary, and up to 20,000 characters of the payload, into the Jira issue it creates. That issue then follows your Jira site's own permissions and retention.

## What we do not collect

- No app stores Atlassian account IDs or email addresses, or copies names from your Atlassian user directory. The License Seat Optimizer reads them from your CSV in the browser and keeps only totals. Names you type into an app yourself, such as in Team Calendar's **Who**, are stored as the table above says.
- No analytics, tracking, cookies or advertising identifiers.
- No copies of your Jira issues or Confluence pages beyond what is listed above. The apps read them when you use a feature and keep only the items in the table.
- No data is sent to us or to any third party. The apps declare no outbound network access, so Forge blocks them from contacting any outside server.

## Where data lives and who can see it

- **Storage.** Atlassian hosts all app data in Forge app storage, separately for each site that installs the app. It never sits on servers we run. Forge hosted storage follows your site's Atlassian data residency location and moves with it ([Forge data residency](https://developer.atlassian.com/platform/forge/data-residency/)).
- **Who can see it.** Only people using the app on your site, within the permissions of the page, issue, space or project it sits on. Label Governance, Alert Dispatch Studio and the License Seat Optimizer appear only on admin pages, and User Macro Rebuilder's macros and usage scans are managed only on its page in Confluence settings. Table Studio and Glossary Studio save only for people who can edit the page or issue.
- **Our access.** We have no way to read or export your app data. Forge keeps technical error logs that the developer can view. Our apps write no log entries of their own, so those logs hold only error messages and stack traces.
- **Atlassian APIs.** The apps call Jira and Confluence only for the feature you are using, and with your own permissions. The one exception is Alert Dispatch Studio, which creates issues as the app because no user is present when a webhook arrives.
- **Sharing.** We do not sell, rent or share data. The only other party involved is Atlassian, as the hosting platform.

## How long data is kept

- Diagrams, macros, tables, glossaries and settings stay until you change them or uninstall the app.
- Label Governance keeps its 25 most recent runs; older runs are deleted automatically.
- Alert Dispatch Studio keeps its 50 most recent delivery results. Duplicate-check fingerprints expire after your dedupe window.
- The License Seat Optimizer keeps only the totals of its most recent audit.
- Import and export job records stay until the app is uninstalled.
- Team Calendar & Leave Planner keeps calendars and events until someone deletes them or a space admin deletes the calendar; it keeps records of the 40 most recent import batches per calendar.
- Table Grid Field keeps column templates until a Jira admin deletes them. Tables live in Jira fields and follow your Jira site's own retention.
- Field Data Dictionary keeps its catalog, entries and settings until the app is uninstalled. An entry stays even after its field is deleted from Jira, so it can still be exported.
- Page Accessibility Checker (WCAG) keeps each space's latest report, exceptions and settings until the app is uninstalled. Each new scan replaces the previous report, and the history keeps counts from the last 12 scans only.
- User Macro Rebuilder keeps rebuilt macros until an admin deletes them, its 5 most recent usage scans and its 50 most recent definition changes; older scans and changes are deleted automatically.
- Legacy Content Unwrapper keeps the latest space scan list and the last 10 unwrap runs; older runs are deleted automatically.
- When you uninstall an app, Atlassian soft-deletes its app storage, then destroys it under Atlassian's data retention policy. If you reinstall within 21 days, Atlassian support can relink the earlier data ([Forge data lifecycle](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/)). To clear browser drafts, clear your browser's site data.

## Permissions each app requests

| App | Scopes |
| --- | --- |
| Mermaid Diagram Studio | `storage:app`, `read:page:confluence`, `write:page:confluence`, `read:jira-work` |
| Mermaid Diagrams for Jira | `storage:app`, `read:jira-work` |
| Markdown Tree Studio | `storage:app`, `read:page:confluence`, `write:page:confluence`, `read:space:confluence`, `read:content-details:confluence`, `write:attachment:confluence` |
| Label Governance | `storage:app`, `read:jira-work`, `write:jira-work` |
| Alert Dispatch Studio | `storage:app`, `read:jira-work`, `write:jira-work` |
| CSV & JSON Table Studio | `storage:app`, `read:page:confluence`, `read:jira-work` |
| Glossary & Acronym Dictionary | `storage:app`, `read:page:confluence`, `read:space:confluence`, `read:jira-work` |
| License Seat Optimizer | `storage:app` |
| Rich Text Notes, Links & Countdown Gadget | `storage:app`, `read:jira-work` |
| Docs-as-Code Sync | `storage:app`, `read:page:confluence`, `write:page:confluence`, `read:space:confluence` |
| Team Calendar & Leave Planner | `storage:app`, `read:space:confluence`, `read:page:confluence` |
| Table Grid Field | `storage:app`, `read:jira-work`, `read:custom-field-contextual-configuration:jira` |
| Field Data Dictionary | `storage:app`, `read:jira-work` |
| Page Accessibility Checker (WCAG) | `storage:app`, `read:space:confluence`, `read:page:confluence` |
| User Macro Rebuilder | `storage:app`, `read:page:confluence`, `read:space:confluence`, `search:confluence` |
| Legacy Content Unwrapper | `storage:app`, `read:space:confluence`, `read:page:confluence`, `write:page:confluence` |

Each app's user guide explains why it needs each scope.

## Your rights, security and changes

- **Your rights.** You control your data through the apps and your Atlassian site. Edit or delete it in the app, or uninstall the app to remove all of it. We hold no copy, so you or your site admin handle any request to see or delete data; email us if you'd like help.
- **Security.** See our [Security Policy](./SECURITY.md).
- **Children.** The apps are business tools and are not meant for children.
- **Changes.** If we change this policy we will update the effective date. Before we change what an app stores, we will post a notice here at least 30 days in advance if any customer has that app installed.

## Contact

Grey Annex, North Charleston, SC 29405, United States. Email: `support@greyannex.com` (legal inquiries: `legal@greyannex.com`). Issues: https://github.com/greyannex/docs/issues
