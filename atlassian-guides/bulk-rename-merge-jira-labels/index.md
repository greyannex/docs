---
title: "How to bulk rename, merge, or delete Jira Cloud labels safely"
description: "Jira Cloud has no native one-click label rename or merge. Compare a zero-egress Forge app with preview and undo against manual JQL bulk edits."
---

# How to bulk rename, merge, or delete Jira Cloud labels safely

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Jira Cloud has no built-in global rename or merge for issue labels — you can run a previewed cleanup with undo in an Atlassian Forge app, or run two-pass JQL Bulk Edits by hand.

---

## Automated cleanup with preview & undo (Atlassian Forge)

If you are cleaning up multiple label variants, auditing site-wide label hygiene, or want a rollback safety net before touching live issues, **Label Manager & Bulk Cleanup for Jira** runs directly inside **Jira settings → Apps → Bulk Label Governance** (the in-app menu name is still **Bulk Label Governance**):

- **Site-wide label inventory:** Lists labels on your site with filtering, pagination, and issue counts.
- **Three operations in one pass:** Rename one label, merge up to 20 source labels into a single target label (deduplicating automatically so each issue receives the target once), or remove selected labels (with extra confirmation).
- **Preview before running:** Shows the exact issue count that will change before modifying anything.
- **Chunked execution with Stop & rate-limit handling:** Updates 50 issues per step so large runs never time out halfway, and respects Jira rate limits.
- **25-run Undo journal:** Records before/after labels per changed issue so an operation can be undone cleanly, while leaving issues that someone edited manually afterward untouched.
- **Zero outbound network egress:** Built 100% on Atlassian Forge (`storage:app`, `read:jira-work`, `write:jira-work`). No user names are stored in the journal and no data leaves your Atlassian site.

- [Read the full Label Manager & Bulk Cleanup for Jira User Guide](../../LABEL_GOVERNANCE_GUIDE.md)
- [View and install Label Manager & Bulk Cleanup for Jira on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3718507517/label-manager-bulk-cleanup-for-jira)

---

## Without an app

For a single label on fewer than 1,000 issues, run two JQL Bulk Edit passes:

1. Search for the old label with JQL:
   ```jql
   labels = "front-end"
   ```
2. Open **⋯ → Bulk change all issues** (capped at **1,000 issues** per run) → **Edit Issues** → **Change Labels** → **Add to existing** → enter `frontend` and confirm.
3. Re-run `labels = "front-end"`, start a second **Bulk change** → **Change Labels** → **Find and remove these** → `front-end`.

**Trade-off:** each label takes two passes (16 runs to merge 8 variants), batches cap at 1,000 issues, there is no preview across multiple labels, and Jira has no built-in undo journal if the wrong label is removed.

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
        "text": "Jira Cloud has no native one-click label rename or merge. You can use Label Manager & Bulk Cleanup for Jira to preview, run, and undo renames or merges in one pass, or search by JQL and run two Bulk Edit passes (add the new label, then find and remove the old label, capped at 1,000 issues per bulk operation)."
      }
    },
    {
      "@type": "Question",
      "name": "How can I merge multiple Jira labels without losing data or risking irreversible mistakes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Label Manager & Bulk Cleanup for Jira previews how many issues will change, merges up to 20 labels in 50-issue chunks with a Stop button, and stores a 25-run Undo journal inside Forge storage on your own Atlassian site with zero outbound network access."
      }
    }
  ]
}
</script>
