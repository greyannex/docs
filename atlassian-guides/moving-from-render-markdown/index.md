---
title: "Moving from Render Markdown in Confluence Cloud"
description: "How to find, preview, and convert Render Markdown macros in Confluence Cloud to a Forge-native live Markdown macro with Confluence search indexing, undo via page history, and zero outbound network access."
---

# Moving from Render Markdown in Confluence Cloud

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

*Grey Annex is not affiliated with StreamlineSoft or the Render Markdown app.*

**Render Markdown** for Confluence Cloud runs on Atlassian Connect. Atlassian has announced that **Atlassian Connect reaches end of support on January 31, 2027**, and Confluence Cloud already displays a deprecation banner on Render Markdown's macro. Atlassian says this doesn't mean every Connect app stops working that day. After it, [only critical security vulnerabilities in Connect will be fixed, and Connect features may be removed with little notice](https://developer.atlassian.com/platform/adopting-forge-from-connect/connect-eos-customer-messaging/). Once converted, the headings and first paragraph of each macro can be found in Confluence search, and the macro follows light and dark mode.

You can move pages one at a time by hand, or convert a space with preview using **[Markdown Importer & Viewer for Confluence](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence?hosting=cloud&tab=overview)** — a 100% Atlassian Forge app with **no outbound network access**.

![Convert Render Markdown macros panel showing scanned pages, external image warning, and live preview](/assets/markdown_convert_render_markdown.png)

---

## Before you start

- **Works before or after removing Render Markdown:** Confluence stores each Render Markdown macro's raw Markdown inside the page's body (`__bodyContent`). The converter reads that stored text directly, so it works whether Render Markdown is still installed or has already been uninstalled.
- **Keep Render Markdown installed until you are happy with the results** if you want to be able to view restored old versions in Confluence page history (see [How to undo](#how-to-undo)).
- **Where your Markdown is kept afterwards:** Render Markdown keeps its text in the page itself. After converting, the text is kept in Markdown Importer & Viewer's own storage on Atlassian's servers. If you later uninstall Markdown Importer & Viewer, converted macros stop showing and that storage is deleted under [Atlassian's data retention policy](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). The page version from before converting still holds the original text, as long as you keep it in page history.
- **Code colors:** Code blocks keep their text and layout, but Render Markdown's syntax highlighting colors are not carried over.
- **External web images:** Because Markdown Importer & Viewer runs on Atlassian Forge with no outbound network access, external web image URLs inside converted Markdown render as clickable links (`Image: name`) rather than inline pictures. The Markdown text itself is preserved unchanged. Any page containing Markdown images starts **unticked** with a picture count warning so you can decide per page.
- **Permissions and privacy:** Every read and write runs with your own Confluence permissions. Scan results stay in your browser; nothing leaves your Atlassian site.

---

## Convert a space step by step

1. Install **[Markdown Importer & Viewer for Confluence](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence?hosting=cloud&tab=overview)** from Atlassian Marketplace.
2. Open the Confluence space you want to convert and open **Markdown Tree Studio** from the space sidebar.
3. Scroll to **Convert Render Markdown macros** and click **Find Render Markdown macros**.
   - The scan reads published pages in the current space (up to 5,000 pages) and lists every page you can see that contains a Render Markdown macro.
   - Other apps' Markdown macros (Forge Markdown apps or Connect macros with other apps' parameters or icons) are left alone.
4. Click **Preview** on any page to inspect each macro rendered by our Markdown reader before anything changes, along with any macros that will be skipped and why.
   - If a Connect `markdown` macro has no vendor icon metadata (for example, edited after Render Markdown was removed), it is labeled **Markdown macro (app not identified)** and starts **unticked** until you check the preview and tick it explicitly.
5. Tick the pages you want to convert and click **Convert {n} pages**.
   - Pages are converted one at a time, and each page is saved as a single minor version labeled `Convert Render Markdown macros`. Nothing else on the page changes — macros inside tables, panels, expands, columns, and lists stay in place, and wide or full-width macro layouts are kept.
   - Click **Stop** at any time to finish the current page and leave the remaining ticked pages untouched. You can run a fresh scan later to continue where you stopped; already-converted pages will no longer appear.
   - If someone edits a page between your preview and clicking Convert, that page is skipped automatically rather than overwriting their edit.
   - Confluence search can find each converted macro by its headings and first paragraph (up to 2,000 characters). The rest of the text is not indexed.
6. If Confluence limits the scan, wait the time shown and click **Continue scan**. If a page reports that Confluence's reply was lost, open that page to check it before trying again.

---

## What is skipped

The converter leaves anything uncertain or outside limits untouched and reports the exact reason per macro:

| Case | What happens |
| --- | --- |
| **Empty macro** | Skipped (`This macro is empty.`). |
| **Macro loading from a URL** (`url` or `location` parameter) | Skipped (`This macro loads its text from a web address, so there is nothing to convert.`). |
| **Inline Markdown macro** | Skipped (`Inline macros can't be converted.` — Forge macros are block-only). |
| **Over 100,000 characters** | Skipped with the exact character count. |
| **Over 240 KiB stored size** | Skipped (for example, long multi-byte text exceeding Forge storage's 240 KiB per-value limit). |
| **More than 50 macros on one page** | The whole page is skipped so you can split or convert it separately. |
| **Macro inside a `legacy-content` wrapper** | Left alone; unwrap legacy content first. |
| **Other Markdown apps** | Ignored and never modified. |
| **Blog posts, templates, and archived pages** | Not included in the scan. |

If a page has several macros and one is over the limit or empty, the valid macros on that page still convert and the skipped macro is left in place with its reason shown in the summary.

---

## How to undo

Every converted page creates a single minor version in Confluence **Page history** (`Convert Render Markdown macros`):

1. Open the page in Confluence.
2. Open the **`...`** menu and choose **Version history** (Page history).
3. Select the version immediately before `Convert Render Markdown macros` and click **Restore**. Restoring also undoes any page edits made since.

> **Note:** The restored Render Markdown macro displays its rendered content only while the Render Markdown app is installed on your site. Open unpublished drafts stay intact in the Confluence editor during conversion — publish them when ready.

---

## Pricing

**Markdown Importer & Viewer for Confluence** is **free for up to 10 users**, then **$0.39 per user per month** on Atlassian Marketplace (with a 30-day free trial). If a licence or trial lapses later, converted macros remain visible in read-only mode; converting additional pages or editing macros requires an active licence.

[Read the full Markdown Importer & Viewer for Confluence guide](/MARKDOWN_TREE_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence?hosting=cloud&tab=overview)

---

## Moving a few pages without an app

If you only have a handful of pages:

1. View the published page, select the text Render Markdown shows, and copy it.
2. Edit the page, paste the copied text below the macro, and check the headings, lists, tables and links.
3. Delete the Render Markdown macro and publish the page.

To keep the Markdown source for another Markdown macro instead, edit the page, open the Render Markdown macro, and copy its raw text into the new macro.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I convert Render Markdown macros after uninstalling Render Markdown?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Confluence keeps each macro's raw Markdown text in the page's ADF body even after Render Markdown is uninstalled, so the converter can still find, preview, and convert them."
      }
    },
    {
      "@type": "Question",
      "name": "Will my Render Markdown pages break on January 31, 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Atlassian Connect reaches end of support on January 31, 2027. Atlassian says this doesn't mean every Connect app stops working that day. After it, only critical security vulnerabilities in Connect will be fixed, and Connect features may be removed with little notice."
      }
    },
    {
      "@type": "Question",
      "name": "How do I undo a converted page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Open Page history on that Confluence page and restore the version right before the Convert Render Markdown macros edit. The old macro displays its rendered text while Render Markdown is installed."
      }
    },
    {
      "@type": "Question",
      "name": "What happens to external images inside converted Render Markdown macros?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Markdown Importer & Viewer runs on Atlassian Forge with no outbound network access, so external web images display as clickable links rather than inline pictures. Pages with Markdown images start unticked with a picture count warning before converting, and the Markdown text is preserved unchanged."
      }
    }
  ]
}
</script>
