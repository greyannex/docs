---
title: "Markdown Importer & Viewer for Confluence: import a folder of Markdown into Confluence"
description: "Turn a folder of Markdown files into a Confluence page tree, export pages back to Markdown, and show Markdown on any page. Preview before anything is created."
---

# Markdown Importer & Viewer for Confluence — User Guide

**Move a folder of Markdown into Confluence without copying pages one at a time.** Choose the folder, check the page tree it will make, and create every page in one go.

- **Import** a folder: folders become parent pages, and pages you already have are never overwritten
- **Export** a page and everything under it as a `.zip` of Markdown files
- **Show Markdown** on any page with a macro
- **Convert** existing Render Markdown macros in a space with a preview before anything changes ([Moving from Render Markdown](/atlassian-guides/moving-from-render-markdown/))

[View Markdown Importer & Viewer for Confluence on Atlassian Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence). No charge for up to 10 users, then $0.39 per user a month.

![Markdown Importer & Viewer for Confluence](./assets/markdown_tree_prod_clean.png)

**Works in:** Confluence.

Files are read in your browser, and pages are created with your own Confluence permissions. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Import a folder of Markdown files

1. In the space, open **Markdown Tree Studio** from the space sidebar.
2. Click **Choose folder…** (or **Choose .md files…**).
3. Pick the parent page with **Change…**. The default is the space homepage.
4. Choose what happens if a page title already exists in the space:
   - **Skip existing pages**: keep the existing page and put any child pages under it.
   - **Add a number suffix**: create "Title (2)", "Title (3)" and so on.
   - Otherwise the import pauses and asks you.
5. Click **Preview page tree** and check the result.
6. Click **Create pages in Confluence**.

**How files become pages:**

```text
docs/                         Confluence
├── index.md          ──►     Docs (parent page)
├── setup.md          ──►     ├── Setup
└── guides/                   └── Guides
    ├── README.md     ──►         (content of Guides)
    └── deploy.md     ──►         └── Deploy
```

- Each sub-folder becomes a parent page. Its `index.md` or `README.md`, if there is one, becomes that page's content.
- A page's title is the file's first heading, or the file name if there is no heading.
- Existing pages are never overwritten.

**Large imports** run in chunks. If you close the tab, reopen the space page and click **Continue import** to finish where it stopped, with no duplicates.

![Import preview showing nested Confluence page tree](./assets/markdown_import_preview.png)

## Export pages as Markdown

1. On the same space page, under **Export pages as Markdown (.zip)**, click **Change…** and choose the top page.
2. Click **Export .zip**.

The `.zip` mirrors the page tree. A page with children becomes a folder with an `index.md`, for example `Root/index.md` and `Root/Section/Leaf.md`.

![Export pages as Markdown (.zip)](./assets/markdown_export_zip.png)

## Live Markdown macro

Edit a page, type `/`, and choose **Markdown Tree Studio** (the macro keeps its in-app name). Click **Edit Markdown**, write or paste Markdown, then **Save**. You can save on an unpublished draft page and publish later. Headings, lists, checklists (`- [ ]`, `- [x]`), callouts, footnotes, tables, clickable links and code blocks (readable in dark mode) are supported. Images in the macro show as links, because the app has no outbound network access. Each macro keeps its own content, and the app follows your site's light or dark theme automatically.

![Markdown Importer & Viewer for Confluence macro on a published Confluence page](./assets/markdown_reader_live.png)

## Convert Render Markdown macros

On the same space page, under **Convert Render Markdown macros**, click **Find Render Markdown macros** to scan the space, preview every macro before anything changes, and convert selected pages to our live Forge macro in a single minor version per page (headings and the first paragraph are added to Confluence search automatically, and you can undo from page history). Other Markdown apps are left alone. Pages containing external web images start unticked because this app runs with no outbound network access (external images show as links).

See the step-by-step guide: **[Moving from Render Markdown](/atlassian-guides/moving-from-render-markdown/)**. *(Grey Annex is not affiliated with StreamlineSoft.)*

![Convert Render Markdown macros with preview before saving](./assets/markdown_convert_render_markdown.png)

## What converts, and how

| Markdown | In Confluence |
| --- | --- |
| Headings, lists, tables, quotes, code blocks | Native Confluence formatting |
| Task list items (`- [ ]`, `- [x]`) | Checkboxes in the live macro; plain list items with brackets in Confluence export view |
| Callouts, footnotes, collapsible `<details>` | Rendered in the live macro |
| Links | `http`, `https` and `mailto` links only; others become plain text |
| Images | Local PNG, JPEG, GIF, and WebP images referenced by imported Markdown (including Obsidian `![[image.png\|300]]` embeds) are verified by file header bytes and uploaded directly as Confluence page attachments with zero external network access. `https` images continue to display via Confluence URL; `http` images become links; missing local images fall back cleanly to alt text. |
| Internal links | Relative links to other imported `.md` files (and Obsidian `[[Page]]` links) become Confluence `<ac:link>` page links. |
| Raw HTML | Shown as text, never run (only safe inline formatting tags such as `<br>`, `<sub>`, `<sup>`, `<kbd>` and `<details>`/`<summary>`) |

## Copied pages and export view

- **Copied pages:** Copying a Confluence page carries the live Markdown macro content over automatically when an editor opens the copy. Editing the copy leaves the original page unchanged.
- **Confluence export view:** Confluence's export view includes the formatted Markdown content (headings, lists, tables, links and code blocks).

## Limits

| Limit | Value |
| --- | --- |
| Files per import | 1,000 |
| Total size per import | 2 MB |
| Pages created per import | 300 |
| Pages per export | 500 |
| Macro content | 100,000 characters |

**Public pages:** If your site lets people open this space without signing in (anonymous access), they can see this too, but can't change it. On a page shared with a Confluence public link, Confluence hides all Marketplace apps, including this one.

- Confluence **Search text** config indexes headings and opening text from the live Markdown macro. On Confluence page templates, the macro shows a clean template placeholder message instead of an error.
- Restoring an older version of the page doesn't bring back older content in this app. For the live Markdown macro, copy the Markdown text from the editor to keep a backup (Export .zip exports Confluence pages, not macro storage).

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save macro content and the progress of imports and exports. |
| `read:space:confluence`, `read:page:confluence` | List a space's pages for the page picker, read the pages you export, and find Render Markdown macros in a space when you start a scan. |
| `write:page:confluence` | Create the pages you import, and update them (only while at version 1) to link uploaded attachments and imported pages. Replace Render Markdown macros on existing pages, only on the pages you tick and convert. |
| `read:content-details:confluence`, `write:attachment:confluence` | Upload local images from your Markdown folder as Confluence page attachments with zero external egress (preserving Runs on Atlassian). |

You can only import into spaces where you can create pages, because the app acts with your Confluence permissions.

## FAQ

**Are my files uploaded anywhere?** No. They are read in your browser and sent only to Confluence, as new pages.

**What happens if the licence lapses?** Macro content still displays. Importing, exporting, converting and saving need an active licence or trial.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Markdown Importer & Viewer for Confluence",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Atlassian Confluence Cloud",
      "url": "https://greyannex.com/MARKDOWN_TREE_GUIDE.html",
      "installUrl": "https://marketplace.atlassian.com/apps/888871919",
      "description": "Turn a folder of Markdown files into a Confluence page tree, export pages back to Markdown, and show Markdown on any page. Preview before anything is created.",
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
          "name": "Are my files uploaded anywhere?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. They are read in your browser and sent only to Confluence, as new pages."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the licence lapses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Macro content still displays. Importing, exporting, converting and saving need an active licence or trial."
          }
        }
      ]
    }
  ]
}
</script>
