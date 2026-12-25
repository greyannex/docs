---
title: "Authenticate automated Markdown imports to Confluence Cloud safely"
description: "Best practices for securing unattended REST API Markdown imports into Confluence Cloud, plus a no-token in-product option for teams."
---

# Authenticate automated Markdown imports to Confluence Cloud safely

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can skip Confluence API tokens altogether by importing Markdown folders inside Confluence with a Forge app, or secure unattended REST API imports with a space-scoped service account token.

---

## Manual folder imports inside Confluence (no API token needed)

When teammates who don't manage CI pipelines or API tokens need to move a folder of `.md` files into Confluence, **Markdown Importer & Viewer for Confluence** runs directly inside Confluence Cloud on Atlassian Forge with **zero declared outbound network permissions** — no external server, scripts, or API tokens required.

![Markdown Importer & Viewer for Confluence previewing a Confluence page tree from a folder of Markdown files before creating any pages](/assets/markdown_import_preview.png)

### What to expect

- **Preview before writing:** shows the exact page tree (folders become parent pages, `index.md` / `README.md` becomes the folder's page) before creating any page.
- **Safe re-runs:** never overwrites existing pages; resumes cleanly if the browser tab closes.
- **Export back out:** exports a page tree as a `.zip` of Markdown files (up to 500 pages).
- **Limits:** up to 300 pages and 2 MB per import; local images are not uploaded automatically yet (`https` image URLs display); links between imported files stay plain text.

[Read the full Markdown Importer & Viewer for Confluence guide](/MARKDOWN_TREE_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-importer-viewer-for-confluence?hosting=cloud&tab=overview)

---

## Without an app

For unattended REST API imports from CI:

1. **Use a dedicated service or bot account**, not a personal account, so jobs keep working when people change teams.
2. **Create a scoped API token** restricted to the minimum Confluence permissions required (such as page read/write scopes).
3. **Restrict space permissions** strictly to the target documentation space — no site-wide or admin access.
4. **Store the token in your CI secret manager** (never in a repository) and rotate it on a schedule.
5. **Mark CI-managed pages** so humans know not to hand-edit generated content directly.

**Trade-off:** scripted imports fit nightly CI pipelines, but you must provision a service account, rotate API tokens, and maintain the upload script.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can non-technical teammates import Markdown folders into Confluence without API tokens?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Markdown Importer & Viewer for Confluence runs inside Confluence Cloud on Atlassian Forge, previews the page tree before creating pages, and needs no API tokens or external scripts."
      }
    },
    {
      "@type": "Question",
      "name": "What is the safest way to authenticate a nightly Markdown import to Confluence Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use a scoped API token belonging to a dedicated service account with permissions restricted only to the target Confluence space, store it in your CI secret manager, and rotate it on a schedule."
      }
    }
  ]
}
</script>
