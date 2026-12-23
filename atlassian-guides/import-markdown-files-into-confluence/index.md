---
title: "Import Markdown files into Confluence"
description: "How to move single Markdown files or whole folders of .md docs into Confluence Cloud as a page tree, with and without a Marketplace app."
---

# Import Markdown files into Confluence

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Confluence Cloud does not have a built-in bulk importer for `.md` files or nested documentation folders. Depending on how many files you have, there are three practical ways to move Markdown into Confluence.

---

## Option 1: Copy rendered preview (best for 1–5 files)

1. Open the `.md` file in VS Code, GitHub, or another Markdown previewer.
2. Copy the **rendered preview** (not the raw `#` / `**` source text).
3. Paste into a new Confluence page. Confluence usually keeps headings, bold text, links, lists and basic tables intact.

---

## Option 2: Script the Confluence REST API (best for custom pipelines)

For automated publishing from a Git repository, convert each `.md` file to HTML/storage format with a Markdown library (for example Python `markdown`) and `POST` pages via the Confluence REST API under a target parent page ID.

---

## Option 3: Import a whole folder inside Confluence

If you want a non-scripted upload that preserves folder nesting, **Markdown Tree Studio** lets you select a local folder of `.md` files, preview the exact Confluence page tree it will create, and create every page in one run without overwriting existing pages.

### Working folder structure example

```text
handbook/
  onboarding.md
  on-call/
    rota.md
    escalation.md
```

Selecting `handbook/` creates:

```text
Handbook
├── Onboarding
└── On-call
    ├── Rota
    └── Escalation
```

![Markdown Tree Studio import preview showing a nested folder mapped to a Confluence page tree](/assets/markdown_import_preview.png)

### Live Markdown macro & `.zip` export

- **Live Markdown macro:** render headings, checklists, callouts, footnotes, tables and dark-mode code blocks directly on any Confluence page. Drafts save automatically, copied pages keep their Markdown, and Confluence's export view includes the formatted content.

![Published Markdown macro showing checklists, table, callout and code block](/assets/markdown_reader_live.png)

- **Export a page tree back to Markdown:** download a page and all child pages (up to 500 pages) as a `.zip` of `.md` files.

![Exporting a Confluence page tree as a zip of Markdown files](/assets/markdown_export_zip.png)

### Current limits to know before importing

- Up to **300 pages** and **2 MB** per import; **500 pages** per `.zip` export.
- **Local images** sitting beside your `.md` files are **not uploaded yet** (`https://` image URLs display).
- **Links between imported `.md` files** stay as plain text until updated manually.
- Existing Confluence pages are never overwritten.
- **Price:** free for up to 10 users, then $0.39/user/month. Runs on Atlassian Forge with zero external egress.

[Read the full Markdown Tree Studio guide](/MARKDOWN_TREE_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/888871919?hosting=cloud&tab=overview)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Confluence Cloud import a folder of Markdown files natively?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. You can copy rendered previews one file at a time, write a Confluence REST API script, or use a Marketplace app like Markdown Tree Studio to preview and import a folder as a nested Confluence page tree."
      }
    },
    {
      "@type": "Question",
      "name": "Does Markdown Tree Studio overwrite existing Confluence pages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The import previews the page tree first and never overwrites pages that already exist in the target space."
      }
    },
    {
      "@type": "Question",
      "name": "Are local images inside a Markdown folder uploaded automatically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not yet. HTTPS image URLs render normally, while local image files sitting beside your Markdown files need to be attached manually after import."
      }
    }
  ]
}
</script>
