# Field Data Dictionary — User Guide

**Works in:** Jira Cloud
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. There is no remote server and no outside file of any kind: no fonts, scripts or images are loaded from the internet.

Field Data Dictionary is a Jira admin page that lists every custom field on your site with how it is used, and lets admins write down what each field is for, who owns it and whether it is still needed. You can export the result as a CSV file or copy it as a table into a Confluence page.

**What it never does:** it never changes Jira. It doesn't delete, merge, rename or edit fields, contexts or screens. Every call it makes to Jira only reads.

![Field Data Dictionary in Jira Cloud](./assets/field_data_dictionary_prod_clean.png)

---

## Who can use it

Only Jira administrators. Everyone else who opens the page sees `Only Jira administrators can use the Field Data Dictionary.` and no field data.

## Quick start

1. As a Jira admin, go to **Settings → Apps** and choose **Field Data Dictionary** in the sidebar.
2. Choose **Refresh catalog**. The app reads your custom fields from Jira and lists them.
3. Choose a field to open its entry. Fill in a description, an owner and a classification, then choose **Save**.
4. Choose **Unused** in the filter to see fields no one has changed for a while, then **Export CSV**.

## Refreshing the catalog

**Refresh catalog** reads your custom fields from Jira, 50 at a time, with when each was last used, how many screens and contexts it is on, and whether Jira has locked it.

- A site with a few hundred fields refreshes in seconds. Larger sites take longer; the page shows `Read N fields…` as it goes.
- The refresh runs while the page is open. If you close the page part-way, the next time you open it the refresh carries on from where it stopped.
- If Jira asks the app to slow down, the page shows `Jira asked us to slow down. Continuing at HH:MM.` and carries on by itself at that time. Nothing is lost.
- Your previous catalog stays on screen until the new one is complete.
- Only one refresh runs at a time. A refresh nobody has moved on for 10 minutes is replaced when someone chooses **Refresh catalog** again.
- The catalog holds up to 10,000 custom fields. On a site with more, the page says so and lists the first 10,000 Jira returned.
- If a field is deleted while a refresh is running, one other field can be missed. It appears again on the next refresh.

**Last refreshed** in the header shows when the catalog was last completed. The catalog is not refreshed on a schedule; choose **Refresh catalog** when you want new figures.

## The catalog

Each row shows the field's name and id, its type, when it was last used, its screens and contexts, whether it is locked, its entry status and owner, and its signals.

- **Search** matches the field's name, ignoring case, or its id: type `10042` or `customfield_10042`.
- **Filter** by one signal. Each option shows how many fields have it.
- **Sort** by name, last used, screens or contexts.

**Last used** is the date the field's value last changed, as Jira tracks it. It shows `Not tracked` when Jira doesn't track that field, and `Unknown` when Jira tracks it but has no date, or when Jira returned nothing the app could read.

## What each signal means

| Signal | Raised when |
| --- | --- |
| **Unused** | Jira tracks the field and its value hasn't changed in 180 days (you can change this in **Settings**). |
| **Usage unknown** | Jira has no last-used date for the field. |
| **On no screens** | The field is on no screen. |
| **Many contexts** | The field has more than 5 contexts (you can change this in **Settings**). |
| **Duplicate name** | Another field of the same type has the same name, ignoring case, spaces, punctuation and full-width characters. |
| **No owner** | The field has no entry, or its entry has no owner. |
| **No description** | The field has no entry, or its entry has no description. |

- **Unknown is not unused.** A field without a tracked date is never flagged **Unused**: it gets **Usage unknown** instead, so you don't remove a field that is in use.
- **Locked fields** are managed by Jira or by another app. They are never flagged **Unused**, **On no screens**, **Many contexts** or **Duplicate name**, but they can still be flagged **No owner** and **No description**.
- If Jira didn't return a field's screen or context count, the matching signal is not raised.

Signals are worked out each time the page loads. They are never stored.

## Writing entries

Choose a row to open its entry. Each entry has:

| Part | Limit |
| --- | --- |
| **Description**: what the field is for | 4,000 characters |
| **Owner**: a person or a team, typed in | 120 characters |
| **Classification**: Public, Internal, Confidential, Restricted or None | — |
| **Allowed values**: a note on what may go in the field | 1,000 characters |
| **Links**: for example the process page the field belongs to | 5 links, each with a label of up to 80 characters and an `https://` address of up to 500 characters |
| **Status**: Active, Deprecated or Retire | — |
| **Retire by**: the date you plan to retire the field (needed for **Retire**) | — |

- A **Retire by** date can't be in the past when you first set it. Once it has passed, the row shows `Retire date passed`. The app does nothing else: retiring the field is up to you.
- **Two admins at once:** if someone else saved the entry while you had it open, **Save** says `Someone else changed this entry. Reload it to see their changes.` and keeps your text on screen.
- **Unsaved changes** are kept in your browser. If you leave and come back, **Restore draft** brings them back. A successful save clears the draft, and **Cancel** throws it away.
- An entry stays even if its field is deleted from Jira. The row shows `Not in last refresh`, and the entry is still exported.
- Entries are kept by field id, so renaming a field in Jira keeps its entry.
- A site can hold up to 10,000 entries.

## Exporting

- **Export CSV** downloads `field-dictionary.csv` with every row that matches your current search and filter. Columns: Field id, Name, Type, Last used, Screens, Contexts, Locked, Status, Retire by, Owner, Classification, Description, Allowed values, Links, Signals. Cells that start with `=`, `+`, `-` or `@` are neutralised, so a spreadsheet won't run them as formulas.
- **Export all entries** downloads `field-dictionary-entries.csv` with every entry, including entries for fields that are no longer in Jira. Use it as a backup.
- **Copy for Confluence** copies a table (name, id, type, owner, classification, status, description) that you can paste into a Confluence page. If your browser blocks the clipboard, the table opens in a box with `Select all and copy, then paste into a Confluence page.`

The app has no Confluence module: **Copy for Confluence** only puts a table on your clipboard.

## Settings

| Setting | Range | Default |
| --- | --- | --- |
| **Unused after (days)** | 30 to 3,650 | 180 |
| **Many contexts above** | 2 to 100 | 5 |

## Licence

With an inactive licence you can still view the catalog and entries and export them, but **Refresh catalog**, **Save** and **Settings** are disabled, with `Your Field Data Dictionary license is inactive. You can still view and export, but not change anything.`

## Data stored and how to remove it

The app stores, in your site's Forge app storage: the catalog (each custom field's id, name, type and usage counts), the progress of the current catalog refresh, the entries you write, and your settings. It records when each entry was last saved, but not who saved it. It stores no Atlassian account ids. An owner you type in is kept as you typed it.

Everything is kept until the app is uninstalled. Your browser keeps your unsaved entry and your last search, filter and sort; clear your browser's site data to remove them.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the catalog, the progress of a refresh, the entries you write and your settings. |
| `read:jira-work` | Check that you are a Jira admin before anything is shown or changed, and list your custom fields with their last-used date, screen count and context count. The app only reads; it never changes Jira. |

## FAQ

**Is my data sent anywhere?** No. The app makes no outbound calls. Everything it stores stays in your site's Forge app storage.

**Can the app delete unused fields for me?** No, on purpose. It shows you which fields to look at; you make changes in Jira's own field settings.

**Why are some fields "Usage unknown"?** Jira doesn't track a last-used date for every field type. The app won't guess, so those fields are never called unused.
