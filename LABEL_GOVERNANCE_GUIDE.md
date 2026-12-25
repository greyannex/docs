---
title: "Label Manager & Bulk Cleanup for Jira: rename, merge and remove Jira labels, with undo"
description: "Clean up duplicate Jira labels across every issue from one admin page. See how many issues will change first, stop partway, and undo recent runs."
---

# Label Manager & Bulk Cleanup for Jira — User Guide

**Turn `front-end`, `FrontEnd` and `frontent` into one label.** Jira has no button to rename or merge a label, so spellings pile up and reports miss issues. This app changes the label on every issue that has it.

- Spots near-duplicate labels automatically and loads any group into Merge in one click
- Filter by all projects or one project, with edit-permission warnings before you run
- See how many issues will change first, with watcher email notifications off by default
- Stop partway and carry on later
- Undo any of the last 25 runs

[View Label Manager & Bulk Cleanup for Jira on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3718507517/label-manager-bulk-cleanup-for-jira). No charge for up to 10 users, then $0.39 per user a month.

![Label Manager & Bulk Cleanup for Jira](./assets/label_governance_prod_clean.png)

**Works in:** Jira (admin page).

Changes are made with your own Jira permissions, so the app can't touch an issue you can't edit. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Open the app

Go to **Jira settings → Apps → Bulk Label Governance** (the in-app menu name is still **Bulk Label Governance**). Only people who can open Jira's app admin pages see it.

## Quick start

1. **Suggested duplicates** highlights labels that differ only by case, punctuation or pluralization. Click **Merge these** on any group to load it into **Change labels**.
2. **Labels on this site** lists your labels. Use **Project** to target all projects or one project, **Previous** and **Next** to page through, or type to filter. Click **Count** on a label to see how many issues use it.
3. Select one or more labels, then choose an **Operation**:
   - **Rename one label**: for example `ui` → `user-interface`.
   - **Merge selected labels into one**: for example `front-end`, `FrontEnd` → `frontend`. Each issue ends up with the target label exactly once.
   - **Remove selected labels from all issues**: requires an extra confirmation.
4. Leave **Notify watchers by email** unchecked unless you want Jira to send notifications (off by default to avoid email storms).
5. Click **Preview** to see how many issues will change. If you lack edit permission on any project holding matching issues, a warning names those projects before you run.
6. Click **Run**. Progress shows as the run works through the issues; **Stop** halts it cleanly. The app follows Jira's light or dark theme automatically.

*Unused labels:* Labels with 0 issues may still appear after a rename, merge or removal. Jira has no API to delete unused labels directly; Jira removes them on its own later once no issue uses them.

![Suggested duplicates ready to load into Merge](./assets/label_duplicates_light.png)

![Project filter, merge preview and watcher emails off by default](./assets/label_preview_light.png)

![Completed merge and undo journal](./assets/label_journal_light.png)

### Step-by-step test walkthrough

To verify end-to-end behavior in a test Jira Cloud site:
1. Add a sample label (e.g. `test-label-a`) to 1–2 test Jira issues.
2. Open **Jira settings → Apps → Bulk Label Governance**.
3. Select `test-label-a`, click **Change labels**, choose **Rename one label** (for example to `test-label-b`), click **Preview** to confirm the issue count, and click **Run**.
4. Confirm the target issue(s) now carry `test-label-b` in Jira, then click **Undo** on the top entry in **Journal** to restore `test-label-a` cleanly.

## Journal and undo

The **Journal** keeps the 25 most recent runs, with their labels, counts, status and any failed issues. For each changed issue it records the labels before and after, so you can **undo** a run. Undo restores the labels the run changed. Issues that someone has edited by hand since are left as they are.

## Safety

- Delete needs an explicit confirmation.
- Labels are checked before a run: no spaces, 1 to 255 characters, and no script markup.
- Issues are changed 50 at a time, and each step stays within Forge's time limit. Large runs continue across steps and never time out halfway.
- If Jira rate-limits the app, the run waits and retries.
- Only the labels field of each issue is changed.

## Limits

| Limit | Value |
| --- | --- |
| Source labels per operation | 20 |
| Issues changed per step | 50 |
| Runs kept in the journal | 25 |

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the run journal, so runs can resume and be undone. |
| `read:jira-work` | List labels and find the issues that carry them. |
| `write:jira-work` | Update the labels on those issues. |

The app acts as the admin who starts the run, so it can only change issues that admin can edit.

## FAQ

**Does this work for Confluence labels?** No. It manages Jira issue labels only.

**Are user names stored in the journal?** No. The journal holds labels, counts, dates and issue IDs and keys only.

**What happens if the licence lapses?** New runs are refused until the licence or trial is active again.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Label Manager & Bulk Cleanup for Jira",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Atlassian Jira Cloud",
      "url": "https://greyannex.com/LABEL_GOVERNANCE_GUIDE.html",
      "installUrl": "https://marketplace.atlassian.com/apps/3718507517",
      "description": "Clean up duplicate Jira labels across every issue from one admin page. See how many issues will change first, stop partway, and undo recent runs.",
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
          "name": "Does this work for Confluence labels?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It manages Jira issue labels only."
          }
        },
        {
          "@type": "Question",
          "name": "Are user names stored in the journal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The journal holds labels, counts, dates and issue IDs and keys only."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the licence lapses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "New runs are refused until the licence or trial is active again."
          }
        }
      ]
    }
  ]
}
</script>
