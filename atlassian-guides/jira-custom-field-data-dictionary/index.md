---
title: "Jira custom field data dictionary: document ownership and find unused fields"
description: "Keep a searchable Jira custom field data dictionary with owners, descriptions, last-used dates, and CSV export, or maintain a spreadsheet by hand."
---

# Jira custom field data dictionary: document ownership and find unused fields

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can list every Jira custom field with its last-used date, screen count, context count, owner, and description inside Jira Cloud with a read-only Forge admin page, or export Jira's field list into a spreadsheet by hand.

---

## One read-only data dictionary inside Jira admin

**Field Data Dictionary** lists every custom field on your Jira Cloud site (up to 10,000 fields) with how it is used, and lets Jira admins record what each field is for, who owns it, and whether it should stay active or be retired.

![Field Data Dictionary in Jira Cloud](/assets/field_data_dictionary_prod_clean.png)

### How it works

1. As a Jira admin, open **Settings → Apps → Field Data Dictionary**.
2. Choose **Refresh catalog**. The app reads your custom fields 50 at a time — including each field's last-used date, screen count, context count, and whether Jira locks it.
3. Click a field to record its **Description** (up to 4,000 chars), **Owner** (up to 120 chars), **Classification** (Public, Internal, Confidential, Restricted, or None), **Allowed values** (up to 1,000 chars), up to 5 `https://` **Links**, and **Status** (`Active`, `Deprecated`, or `Retire` with a **Retire by** date).
4. Filter by signal (**Unused**, **Usage unknown**, **On no screens**, **Many contexts**, **Duplicate name**, **No owner**, **No description**), then **Export CSV** or **Copy for Confluence**.

### What to expect

- **Read-only toward Jira:** the app never deletes, merges, renames, or edits fields, contexts, or screens.
- **Unknown is not unused:** fields where Jira does not track a last-used date are marked **Usage unknown**, never **Unused**. Locked fields are never flagged Unused, On no screens, Many contexts, or Duplicate name.
- **Configurable thresholds:** **Unused after (days)** defaults to 180 (range 30–3,650); **Many contexts above** defaults to 5 (range 2–100).
- **Safe exports:** **Export CSV** neutralises cells starting with `=`, `+`, `-`, or `@` against spreadsheet formulas. **Export all entries** backs up every entry, including fields deleted from Jira.
- **Conflict protection:** concurrent admin saves cannot silently overwrite each other. Unsaved changes stay in your browser as a draft.
- **Access & zero egress:** only Jira administrators can open the page. All data stays in Forge storage on your site with no outbound network access and no stored Atlassian account ids.

[Read the full Field Data Dictionary guide](/FIELD_DATA_DICTIONARY_GUIDE.html)

---

## Without an app

1. Export or copy your custom field list from Jira admin settings into a spreadsheet or Confluence table.
2. Add columns for **Owner**, **Description**, **Classification**, and **Status**, and manually check screen and context counts one field at a time.

**Trade-off:** Jira does not automatically join last-used dates, screen counts, and context counts with your ownership notes, so the spreadsheet drifts out of date quickly after every cleanup.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Field Data Dictionary delete unused custom fields automatically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Field Data Dictionary only reads Jira metadata and never edits or deletes fields, contexts, or screens."
      }
    },
    {
      "@type": "Question",
      "name": "Who can view or edit the Field Data Dictionary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Only Jira administrators. Everyone else sees an access message and no field data."
      }
    },
    {
      "@type": "Question",
      "name": "Why are some custom fields marked Usage unknown?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jira does not track a last-used date for every field type. The app labels those fields Usage unknown rather than guessing they are unused."
      }
    }
  ]
}
</script>
