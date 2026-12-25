---
title: "Confluence page accessibility checker (WCAG 2.1 AA automated checks)"
description: "Scan a Confluence space for nine automated WCAG 2.1 Level AA checks, record accepted exceptions, and download an evidence report — or review pages by hand."
---

# Confluence page accessibility checker: run automated WCAG 2.1 AA checks

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can run nine automated WCAG 2.1 Level AA checks across every current page a space admin can view with a read-only Forge space page, or review each Confluence page manually with a checklist.

---

## Automated space scans and evidence reports inside Confluence

**Page Accessibility Checker (WCAG)** scans up to 5,000 pages in a Confluence space against nine checks (C1–C8 **Fail**, C9 **Review**), explains how to fix each finding in the editor, tracks accepted exceptions, and downloads a dated CSV or self-contained HTML evidence report.

![Page Accessibility Checker (WCAG) in Confluence Cloud](/assets/page_accessibility_checker_prod_clean.png)

### The nine checks

- **C1 Image alt text** (`1.1.1`): flags missing alt text, filenames, or generic words like `image` or `screenshot`.
- **C2 Heading levels** (`1.3.1`): flags skipped heading levels or pages starting at H3 or deeper.
- **C3 Empty heading** (`1.3.1`, `2.4.6`): flags headings with no text.
- **C4 Table headers** (`1.3.1`): flags tables (`2×2` or larger) with no header row or header column.
- **C5 Lists typed by hand** (`1.3.1`): flags consecutive paragraphs starting with `- `, `* `, `• `, or numbers.
- **C6 Link text** (`2.4.4`): flags bare URLs and vague phrases such as `click here` or `read more` (plus up to 30 extra phrases per space).
- **C7 Text contrast** (`1.4.3`): flags coloured text below `3:1` in H1 or `4.5:1` in H2–H6 and body text (light theme).
- **C8 Page title** (`2.4.2`): flags titles shorter than 3 characters, starting with `Copy of `, or generic names like `Untitled`.
- **C9 Video captions** (`1.2.2`, review): reminds a reviewer to verify captions on embedded videos.

### What to expect

- **Read-only toward Confluence:** the app has no permission to edit pages and never changes content.
- **Honest scope:** automated checks cannot verify whether alt text is meaningful, reading order makes sense, colour is the sole cue, videos have captions, or attachments are accessible. A clean scan is not a WCAG conformance claim.
- **Permissions-aware:** space admins run space scans, manage up to 500 excluded pages and 2,000 accepted exceptions (with required reason and optional end date up to 365 days). Anyone who can view the space can run **Check page** on one published page.
- **History & exports:** keeps the last 12 scans; **Download CSV** neutralises formula characters, and **Download evidence report** saves a script-free HTML report.
- **Zero external egress:** runs entirely on Atlassian Forge with no outbound network access.

[Read the full Page Accessibility Checker (WCAG) guide](/PAGE_ACCESSIBILITY_CHECKER_GUIDE.html)

---

## Without an app

1. Maintain a manual accessibility checklist (alt text, heading order, table headers, descriptive links, colour contrast, captions).
2. Open each published Confluence page individually and review it with a browser inspector and contrast checker.

**Trade-off:** manual review catches meaning and reading order that automation cannot, but repeating structural checks by hand across hundreds or thousands of pages leaves no repeatable scan history or dated evidence report.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Page Accessibility Checker modify Confluence pages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The app only reads published Confluence pages and has no permission to edit content."
      }
    },
    {
      "@type": "Question",
      "name": "Does a scan with zero findings prove a page conforms to WCAG?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Automated checks find only some issues. A person still needs to verify alt text meaning, reading order, video captions, and attachments."
      }
    },
    {
      "@type": "Question",
      "name": "Can non-admins check a single page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Anyone who can view the space can paste a page link or id into Check page to inspect its published version without storing a report."
      }
    }
  ]
}
</script>
