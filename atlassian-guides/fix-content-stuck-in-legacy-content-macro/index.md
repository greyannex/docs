---
title: "Fix content stuck in the legacy content macro"
description: "How to detect, unwrap, and restore Confluence Cloud pages trapped inside the migration legacy content macro."
---

# Fix content stuck in the legacy content macro

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

When pages migrate from Data Center or the retired Confluence legacy editor to Cloud, Atlassian sometimes wraps unsupported macro nesting inside the **legacy content** migration macro (`extensionType: com.atlassian.confluence.migration`, `extensionKey: legacy-content`). For example, putting an `info`, `note`, `tip`, `warning`, `expand`, or multi-column layout inside a `panel` triggers this wrapper.

Content inside the legacy content macro can be awkward to edit collaboratively, blocked from template edits, and invisible to newer Cloud search and AI tools.

## 1. Check whether a page contains a legacy content macro

You can inspect a page's Atlassian Document Format (ADF) through the Confluence REST v2 API:

```bash
GET /wiki/api/v2/pages/{pageId}?body-format=atlas_doc_format
```

Search the returned JSON for `"extensionKey": "legacy-content"`. Each wrapper holds two copies of the inner content:

- `attrs.parameters.nestedContent` — the inner Cloud ADF document
- `attrs.parameters.cxhtml` — the original Confluence storage XML

## 2. Unwrap manually in the Confluence editor

For a handful of pages:

1. Open the page in **Edit** mode.
2. Copy the inner text (and rebuild any tables or nested macros using native Cloud elements).
3. Paste or place them **outside** the enclosing panel as sibling blocks (Cloud does not allow nested panels or expands inside a panel).
4. Delete the empty wrapper block and click **Update**.
5. Check **Page history** afterward to verify no text or nested macros were lost.

*(Note: [Atlassian documents](https://support.atlassian.com/confluence-cloud/docs/the-legacy-content-macro/) that you can copy text inside the legacy content macro, while unsupported elements such as nested macros cannot be copied and pasted outside it.)*

## 3. Unwrap safely via the Confluence REST API

For larger spaces, unwrapping via ADF preserves nested macros without re-wrapping:

1. Save a backup of `?body-format=storage`, `?body-format=atlas_doc_format`, and `?body-format=view` before modifying the page.
2. Lift each valid `attrs.parameters.nestedContent.content` array out of the `legacy-content` extension node.
3. If the wrapper sat inside a `panel` and a lifted block cannot sit inside a panel, split that enclosing `panel` into before/after sibling panels around the lifted block so the resulting ADF obeys Cloud's nesting rules. (Blocks allowed inside panels can stay in the same panel.)
4. Never drop a wrapper that lacks valid `nestedContent.content` or contains an unknown node type — leave it untouched inside the macro for manual review.
5. Save with `PUT /wiki/api/v2/pages/{pageId}` using the next `version.number` and `"minorEdit": true` so watchers aren't emailed and Confluence **Page history** can restore the previous version in one click.
6. Re-open the page in the editor, make a no-op edit, and publish once to confirm Confluence does not re-wrap the content.
