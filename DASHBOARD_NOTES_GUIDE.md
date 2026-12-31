---
title: "Rich Text Notes, Links & Countdown Gadget: notes, quick links and countdowns on a Jira dashboard"
description: "Add formatted Markdown notes with uploaded images, grouped quick links, or a release countdown to any Jira Cloud dashboard, with zero outbound network access."
---

# Rich Text Notes, Links & Countdown Gadget — User Guide

[View Rich Text Notes, Links & Countdown Gadget on Atlassian Marketplace](https://marketplace.atlassian.com/apps/2696200831) · [Watch the 70-second demo](https://youtu.be/ph39mofkj3Q). No charge for up to 10 users, then $0.50 per user a month.

**Works in:** Jira (dashboard gadget)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. There is no remote server and no outside file of any kind: no fonts, scripts or images are loaded from the internet.

One gadget shows one of three things on a Jira dashboard: a formatted note, a set of quick links, or a countdown to a date or to a project's next release.

![Rich Text Notes, Links & Countdown Gadget](./assets/dashboard_notes_prod_clean.png)

---

## Quick start

1. Open a Jira dashboard you can edit and choose **Edit**, then **Add gadget**.
2. Find **Rich Text Notes, Links & Countdown Gadget** and add it.
3. Choose what the gadget shows: **Notes**, **Links** or **Countdown**. The choice is fixed once saved; to show something else, add another gadget.
4. Fill it in and choose **Save**.

## Notes

Type Markdown-style text, or use the toolbar to insert it. The preview beside the editor shows exactly what viewers will see.

| You type | You get |
| --- | --- |
| `# Heading`, `## Heading`, `### Heading` | Three heading sizes |
| `**bold**`, `*italic*`, `~~struck~~`, `` `code` `` | Inline formatting |
| A line of three backticks before and after | A code block |
| `- item` or `1. item`, indented two spaces for a second level | Bullet and numbered lists |
| `- [ ] task` and `- [x] done` | Task items with tick boxes |
| `> quoted` | A block quote |
| `---` | A horizontal rule |
| `[label](https://example.com)` | A link |
| Rows of cells between pipes, with `| --- |` under the header | A simple table, up to 50 rows and 8 columns |

Anything else, including HTML, shows as plain text.

**Links** may start with `https://`, `http://`, `mailto:` or `/` (a page on this Jira site). Anything else, such as `javascript:`, shows as text. Links never open inside the gadget: links to this Jira site open in the same window, others in a new tab.

**Tasks:** people who can edit the dashboard can tick tasks straight from the dashboard. Everyone else sees the boxes but can't change them.

**Images:** use **Image** in the toolbar to upload up to 6 PNG, JPEG, WebP or GIF images per note, with alt text and a size (**Small**, **Medium** or **Full width**). Images are resized in your browser on upload to at most 1,600 px and 150 KiB and stored inside Forge storage on your Jira site, with nothing loaded from the internet. SVG files and external image URLs are not supported. An image you remove from the note stays stored while one of the gadget's last 5 saved versions still uses it, so restoring that version brings the image back. Once no saved version uses it, its stored bytes are deleted on the next save.

**Show until** (optional): after this date viewers see only one line, `This note expired on {date}`. Editors see that line above the note, so they can update or remove it.

**Accent** (optional): info, success, warning or danger, shown as a coloured border with an icon and a word, so it doesn't depend on colour alone.

## Links

Up to 60 links in up to 12 groups. Each link has a label, a URL (same rule as links in notes) and an optional one-line description. Show them as a **list** or as **tiles**. Use **Move up** and **Move down** to reorder; they work from the keyboard.

## Countdown

Count down to either:

- **A date and time** in a time zone you choose, or
- **A project's next release**: the earliest unreleased version with a release date of today or later. With none, the gadget says `No upcoming release in {project}`. People who can't see the project see `You don't have access to this project's releases.` and nothing else.

The gadget shows days, and hours as well when less than three days are left. After the date it shows how many days ago it was. It updates every minute without reloading.

## Who can edit

Anyone who can see the dashboard can see the gadget's content. Saving, restoring and ticking tasks need permission to edit the dashboard; Jira is asked each time. If two people edit at once, the second save is refused as out of date, so nobody silently overwrites anyone; reload and reapply your change.

Every save is read back before the gadget says it is saved. If anything goes wrong your text stays in the editor, and an unsaved draft is kept in your browser.

## History

The last 5 saved versions are listed in the edit view with the time they were saved. **Restore** brings one back as a new save, so nothing is lost by restoring. The gadget does not record who saved a version.

## Moving from another text or HTML gadget

- **Paste:** copy the formatted content from the old gadget and paste it into the editor. Headings, lists, emphasis, links and tables are kept; scripts, styles, images, frames and anything unknown are dropped, and the editor shows what was kept and what was dropped before you save.
- **Copy as text** puts a gadget's source on the clipboard, so you can paste it into a gadget on another dashboard.
- **Coming from the server HTML gadget:** raw HTML is not supported, on purpose. HTML in a gadget can run scripts for everyone who opens the dashboard, so this gadget only shows the formatting above.

A copied dashboard starts with the same content as the original. Its first save gives it a copy of its own, so editing one dashboard never changes the other. Ticking tasks on a copied dashboard needs one save there first.

## Not supported

- Raw HTML, embeds and frames.
- Images by URL (external image hosts) or SVG files.
- Custom CSS.

## Limits

| Limit | Value |
| --- | --- |
| Note length | 20,000 characters |
| Links per gadget | 60, in up to 12 groups |
| Link label / URL / description | 60 / 500 / 120 characters |
| Countdown label | 80 characters |
| Table size | 50 rows, 8 columns |
| Images per note | 6 (PNG, JPEG, WebP, GIF; max 1,600 px, 150 KiB each) |
| Saved versions | 5 |
| Pasted content | 200,000 characters |

## Removing a gadget

Removing a gadget from a dashboard leaves its content in the app's storage on your site, because Jira doesn't tell apps when a gadget is removed. Each leftover note is at most 20,000 characters plus its 5 saved versions and the images those versions use (up to 6 per version). Uninstalling the app removes all of it.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save each gadget's content, its last 5 versions, and the images they use (up to 6 per version). |
| `read:jira-work` | Check that you can edit the dashboard before saving, and read a project's versions for the release countdown. |

## FAQ

**Is my content sent anywhere?** No. It is stored in Forge storage on your site and the app makes no outbound calls.

**What happens if the licence lapses?** Gadgets keep showing their content. Saving, restoring and ticking tasks need an active licence or trial.

**Does it match dark mode?** Yes. It uses Jira's own colours and font in light and dark themes.

Questions: [support@greyannex.com](mailto:support@greyannex.com).
