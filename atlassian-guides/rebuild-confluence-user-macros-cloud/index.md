---
title: "Rebuild Confluence user macros after moving to Cloud"
description: "How to inventory, simplify, and replace Data Center user macros after migrating to Confluence Cloud."
---

# Rebuild Confluence user macros after moving to Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Atlassian's Confluence Cloud Migration Assistant [does not migrate Data Center user-created macros](https://support.atlassian.com/migration/docs/what-migrates-with-the-confluence-cloud-migration-assistant/). After a move to Cloud, pages that relied on them display **Unknown macro** placeholders.

## 1. Inventory the macros that still matter

Before rebuilding anything, find out which legacy macros are actually used in Cloud:

1. Query the Confluence REST search API (signed in to your site) with CQL to find each macro name:

   ```text
   https://YOUR-SITE.atlassian.net/wiki/rest/api/content/search?cql=macro="your-macro-name"
   ```

2. Record the space key, page count, and macro owner. Many legacy macros are unused or duplicates of native Cloud features.
3. Export the original Data Center macro templates from **General configuration → User macros → Edit** (noting each macro's body processing mode and `## @param` declarations).

## 2. Replace simple macros with native Cloud elements

Where possible, retire the user macro completely:

- **Coloured callouts / status boxes:** replace with native Info, Note, Success, Warning, or Status elements.
- **Repeated boilerplate sections:** replace with Confluence Templates or the **Excerpt** / **Include Page** macros.
- **Simple tables or layouts:** convert directly to native Cloud tables and section layouts.

## 3. Rewrite dynamic templates safely

Confluence Cloud does not execute arbitrary Velocity templates or allow access to server-side Java objects (`$action`, `$req`, `$helper`, or `$content.getTitle()`). When moving a template to a Cloud replacement or Forge app:

- Move inline `style="..."` attributes to reusable CSS classes so light and dark themes remain readable.
- Replace `$content.getTitle()` and `$space.getName()` with explicit macro parameters.
- Replace `$req.contextPath/display/...` links with relative `/wiki/spaces/...` links.
- Strip script tags, event handlers (`onclick`, `onload`), and embeds.

## 4. Roll out page by page

1. Test each rebuilt macro on a copy of a real page first.
2. Check rendering in both **light** and **dark** Confluence themes.
3. Confirm missing or deleted definitions display a clear message instead of failing silently.
4. Keep the original legacy macro scan list until every page has been updated.
