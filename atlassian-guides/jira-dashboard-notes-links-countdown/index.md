---
title: "Jira dashboard notes, quick links, and countdown gadget"
description: "Add formatted Markdown notes, images, grouped quick links, or release countdowns to a Jira Cloud dashboard — without raw HTML scripts."
---

# Jira dashboard notes, quick links, and countdown gadget

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can show formatted Markdown notes, grouped quick links, or a release countdown directly on a Jira Cloud dashboard with a zero-egress Forge gadget, or use Jira's built-in filtered lists and links to an external Confluence page.

---

## Notes, links, or a countdown right on your Jira dashboard

**Rich Text Notes, Links & Countdown Gadget** gives each gadget instance one of three modes — **Notes**, **Links**, or **Countdown** — with live preview, Jira light/dark theme matching, and zero raw HTML execution.

![Rich Text Notes, Links & Countdown Gadget](/assets/dashboard_notes_prod_clean.png)

### Three modes

- **Notes:** write headings (`#`–`###`), bold/italic/strikethrough, inline code, fenced code blocks, lists, tickable `- [ ]` task lists, block quotes, horizontal rules, safe links (`https://`, `http://`, `mailto:`, `/`), tables (up to 50 rows × 8 columns), and up to 6 uploaded PNG/JPEG/WebP/GIF images (resized to at most 1,600 px and 150 KiB in Forge storage). Optional **Show until** expiry date and **Accent** border (info, success, warning, danger).
- **Links:** up to 60 links in up to 12 groups as a **list** or **tiles**, with keyboard-accessible **Move up** / **Move down** ordering.
- **Countdown:** count down to a date and time in a chosen time zone, or to a Jira project's next unreleased version date. Updates every minute without reloading.

### What to expect

- **No raw HTML or scripts:** raw HTML, embeds, frames, custom CSS, SVG uploads, and external image URLs are intentionally unsupported for dashboard safety.
- **Version history & conflict protection:** keeps the last 5 saved versions (**Restore** creates a new save). Concurrent saves are refused rather than silently overwriting someone else's edit.
- **Permissions:** viewers can read content and check off nothing; dashboard editors can save, restore, and tick tasks directly from the dashboard.
- **Zero external egress:** runs entirely on Atlassian Forge with no outbound network access.

[Read the full Rich Text Notes, Links & Countdown Gadget guide](/DASHBOARD_NOTES_GUIDE.html)

---

## Without an app

1. Create a Confluence page containing your team notes, links, or target dates.
2. Add the URL to your Jira project sidebar shortcuts or reference it in a pinned Jira issue description.

**Trade-off:** people have to leave the Jira dashboard to read instructions, check links, or see a live countdown to the next release.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does the gadget allow raw HTML or script tags?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Raw HTML, embeds, frames, and custom CSS are intentionally unsupported so a gadget cannot run scripts on the dashboard. Markdown formatting renders safely instead."
      }
    },
    {
      "@type": "Question",
      "name": "Can a countdown follow a Jira project's next release date?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Countdown mode can track the earliest unreleased version with a release date of today or later, respecting each viewer's project access."
      }
    },
    {
      "@type": "Question",
      "name": "Can I switch a gadget between Notes, Links, and Countdown later?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The mode is fixed once saved; to display a different mode, add another gadget to the dashboard."
      }
    }
  ]
}
</script>
