# Legacy Content Unwrapper — User Guide

![Legacy Content Unwrapper scan results in Confluence Cloud](assets/legacy_content_unwrapper_prod_clean.png)

**Works in:** Confluence Cloud (space page)
**Hosting:** Runs entirely on Atlassian Forge, with no outbound network access (`Runs on Atlassian`).
**Pricing:** Free for up to 10 users, then `$0.39` per user a month.

Legacy Content Unwrapper scans a Confluence space for pages holding the migration `legacy-content` macro (`extensionType: com.atlassian.confluence.migration`, `extensionKey: legacy-content`), shows a preview of every wrapped block, and unwraps selected blocks into native Cloud blocks in a single undoable page version.

## Getting started

1. Open the Confluence space you want to check and select **Space apps → Legacy Content Unwrapper**.
2. Click **Scan space**. The app pages through the space using your own permissions and lists every page holding a `legacy-content` wrapper along with its count of **convertible** and **kept untouched** blocks.
3. Click **Preview** next to a page to inspect each wrapped block before changing anything.
4. Review the checkboxes. Unconvertible blocks (missing nested ADF content, unknown inner block types, or depth limits) stay unchecked and disabled so content is **never dropped**.
5. Click **Unwrap selected** (available only to users who can edit the page).

## Safe undo & Page History

Every unwrap runs an `expectedVersion` conflict check and writes **one** page version with `minorEdit: true` so page watchers are not emailed. To undo an unwrap, open the page's **Page history** and restore the previous version.

## Exporting scan results

Click **Export CSV** to download the current space scan list. Cells starting with `=`, `+`, `-`, or `@` are prefixed with `'` so spreadsheets will not execute them as formulas.

## What is stored

In Forge hosted app storage (deleted on uninstall, never containing page bodies or personal data):

- **the latest space scan list of pages holding legacy content macros (page IDs, titles, and wrapper counts)**
- **the last 10 unwrap runs (page IDs, titles, version numbers, and counts)**

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Stores the latest space scan list (page IDs and counts only — no page titles or bodies) and the last 10 unwrap run summaries in Forge hosted storage. |
| `read:space:confluence` | Checks your space permissions `asUser()` before scanning or displaying results. |
| `read:page:confluence` | Reads pages in ADF format `asUser()` to scan, preview, and verify edit permissions. |
| `write:page:confluence` | Saves one `minorEdit: true` page version `asUser()` only when an editor clicks **Unwrap selected**. |

## FAQ

**Does the app drop content it can't convert?** No. Any wrapper missing valid nested ADF content or containing unsupported blocks is left untouched inside the macro with a clear reason.

**Does any data leave Atlassian?** No. There is zero external network access.

**Can viewers unwrap pages?** No. Unwrapping checks page `update` permission `asUser()` and disables the button for viewers.
