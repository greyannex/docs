---
title: "Authenticate automated Markdown imports to Confluence Cloud safely"
description: "Best practices for securing unattended REST API Markdown imports into Confluence Cloud, plus a no-token in-product option for teams."
---

# Authenticate automated Markdown imports to Confluence Cloud safely

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

If your team runs nightly CI jobs that import Markdown files into Confluence Cloud via the REST API, how you store and scope credentials matters as much as the converter itself.

Here are two ways to handle authentication safely depending on whether imports are automated or run by people in Confluence.

---

## Option 1: Unattended REST API imports (without an app)

1. **Use a dedicated service or bot account**, not a personal user's account, so imports don't break when someone changes teams or leaves.
2. **Create a scoped API token** restricted to the minimum Confluence permissions the job needs (for example, page read/write scopes) instead of a broad classic token wherever supported.
3. **Limit space permissions** on that service account strictly to the target documentation space — do not grant site-wide or admin access.
4. **Store the token in your CI secret manager** (never committed in a repository) and rotate it on a regular schedule.
5. **Avoid overwriting manual edits unintentionally:** record which space or parent page is managed by CI so humans know not to hand-edit generated pages directly.

---

## Option 2: Manual folder imports inside Confluence (no API token needed)

When teammates who don't manage CI pipelines or API tokens need to move a folder of `.md` files into Confluence, **Markdown Tree Studio** runs directly inside Confluence Cloud on Atlassian Forge with **zero declared outbound network permissions** — no external server, scripts, or API tokens required.

![Markdown Tree Studio previewing a Confluence page tree from a folder of Markdown files before creating any pages](/assets/markdown_import_preview.png)

### What to expect

- **Preview before writing:** shows the exact page tree (folders become parent pages, `index.md` / `README.md` becomes the folder's page) before creating any page.
- **Safe re-runs:** never overwrites existing pages; resumes cleanly if the browser tab closes.
- **Export back out:** exports a page tree as a `.zip` of Markdown files (up to 500 pages).
- **Limits:** up to 300 pages and 2 MB per import; local images are not uploaded automatically yet (`https` image URLs display); links between imported files stay plain text.

[Read the full Markdown Tree Studio guide](/MARKDOWN_TREE_GUIDE.html) · [View on Atlassian Marketplace](https://marketplace.atlassian.com/apps/888871919/markdown-tree-studio?hosting=cloud&tab=overview)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the safest way to authenticate a nightly Markdown import to Confluence Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use a scoped API token belonging to a dedicated service account with permissions restricted only to the target Confluence space, store it in your CI secret manager, and rotate it on a schedule."
      }
    },
    {
      "@type": "Question",
      "name": "Can non-technical teammates import Markdown folders into Confluence without API tokens?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Markdown Tree Studio runs inside Confluence Cloud on Atlassian Forge, previews the page tree before creating pages, and needs no API tokens or external scripts."
      }
    }
  ]
}
</script>
