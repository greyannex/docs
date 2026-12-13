---
title: "How to bulk rename, merge, or delete Jira Cloud labels safely"
description: "Jira Cloud has no native one-click label rename or merge. Compare manual JQL bulk edits against a zero-egress Forge app with preview and undo."
---

# How to bulk rename, merge, or delete Jira Cloud labels safely

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Jira Cloud issue labels are free-text strings. Any user who can edit an issue can type a new label, which quickly leaves teams with near-duplicates such as `frontend`, `front-end`, and `FrontEnd`, or typos across hundreds of issues. Jira Cloud does not include a built-in global **rename** or **merge** action for labels.

Here is how to clean up Jira Cloud labels using Jira's native Bulk Edit feature, where that approach hits hard limits, and when a dedicated Atlassian Forge admin tool is safer.

---

## Option 1: Manual JQL Bulk Edit (native, free)

If you only need to fix a single label on fewer than 1,000 issues, you can do it natively in two passes:

1. Open **Filters → Search issues** (or **Issues**) and run a JQL query for the old label:
   ```jql
   labels = "front-end"
   ```
2. Open **⋯ → Bulk change all issues** (capped at **1,000 issues** per operation).
3. Select all matching issues → **Edit Issues** → **Change Labels** → **Add to existing** → enter `frontend` → confirm.
4. Wait for the bulk job to finish, re-run the JQL query `labels = "front-end"`, start a second **Bulk change** → **Change Labels** → **Find and remove these** → `front-end`.

### Where native Bulk Edit breaks down

| Limitation | Impact during cleanup |
| --- | --- |
| **Two-pass workflow per label** | Merging 8 messy label variants means 16 separate JQL searches and bulk-edit wizards. |
| **1,000-issue ceiling per batch** | Large sites must slice JQL queries manually by project or key range. |
| **No single-click undo** | If you accidentally remove the wrong label across 400 issues, Jira has no built-in rollback journal for label changes. |
| **No preview count across multiple labels** | You must check each JQL filter separately before merging variants. |

---

## Option 2: Automated cleanup with preview & undo (Atlassian Forge)

If you are cleaning up multiple label variants, auditing site-wide label hygiene, or want a rollback safety net before touching live issues, **Bulk Label Governance** runs directly inside **Jira settings → Apps → Bulk Label Governance**:

- **Site-wide label inventory:** Lists labels on your site with filtering, pagination, and issue counts.
- **Three operations in one pass:** Rename one label, merge up to 20 source labels into a single target label (deduplicating automatically so each issue receives the target once), or remove selected labels (with extra confirmation).
- **Preview before running:** Shows the exact issue count that will change before modifying anything.
- **Chunked execution with Stop & rate-limit handling:** Updates 50 issues per step so large runs never time out halfway, and respects Jira rate limits.
- **25-run Undo journal:** Records before/after labels per changed issue so an operation can be undone cleanly, while leaving issues that someone edited manually afterward untouched.
- **Zero outbound network egress:** Built 100% on Atlassian Forge (`storage:app`, `read:jira-work`, `write:jira-work`). No user names are stored in the journal and no data leaves your Atlassian site.

- [Read the full Bulk Label Governance User Guide](../../LABEL_GOVERNANCE_GUIDE.md)
- [View and install Bulk Label Governance on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3718507517)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can you rename a label globally in Jira Cloud natively?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jira Cloud has no native one-click label rename or merge. You must search by JQL, run Bulk Edit to add the new label, and then run a second Bulk Edit to find and remove the old label (capped at 1,000 issues per bulk operation)."
      }
    },
    {
      "@type": "Question",
      "name": "How can I merge multiple Jira labels without losing data or risking irreversible mistakes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bulk Label Governance previews how many issues will change, merges up to 20 labels in 50-issue chunks with a Stop button, and stores a 25-run Undo journal inside Forge storage on your own Atlassian site with zero outbound network access."
      }
    }
  ]
}
</script>
