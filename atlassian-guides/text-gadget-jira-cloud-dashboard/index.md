---
title: "How to add text, links or notes to a Jira Cloud dashboard"
description: "Jira Cloud has no built-in text gadget. The options with and without an app, and how to move notes from one gadget to another without losing formatting."
---

# How to add text, links or notes to a Jira Cloud dashboard

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

Jira Cloud has no built-in text gadget (Atlassian closed [JRACLOUD-21965](https://jira.atlassian.com/browse/JRACLOUD-21965) as "Won't Do") — you can add notes with a Marketplace dashboard gadget, or work around it with a Filter Results gadget or a Confluence page.

---

## Our gadget

We make **Rich Text Notes, Links & Countdown Gadget**. It is in Atlassian's Marketplace review, so you can't install it yet. When it is approved, [our Marketplace page](https://marketplace.atlassian.com/vendors/94319890) will list it.

- **Notes** with headings, tables, checklists and up to 6 uploaded images, **links** in groups, or a **countdown** to a date or a project's next release.
- **Pasting from another gadget** keeps headings, lists, emphasis, links and tables, and shows what was dropped before you save. Images need uploading again.
- **Only people who can edit the dashboard** can change it. The last 5 versions are kept.
- **Content stays in Atlassian's cloud** with your site. The app has no outbound network access.
- **It doesn't do** raw HTML, embeds, or images by web address.

[Read the user guide](../../DASHBOARD_NOTES_GUIDE.md)

---

## Without an app

| Option | Good for | Drawback |
| --- | --- | --- |
| **A work item as the note.** Create one with the message as its summary, save a filter that finds only it, and show it in a **Filter Results** gadget. | One short line, such as "Release freeze until Friday" | Plain text only, and people may mistake it for real work |
| **A Confluence page instead of a dashboard.** Write the text there and show the work with a Jira macro. | Guidance that matters more than the charts | People have to open Confluence, and you lose Jira's chart gadgets |

**Trade-off:** a Filter Results workaround is plain text only and can look like real work, while a Confluence page sends readers out of Jira and drops Jira's chart gadgets.

## With an app

Search the Marketplace for "text gadget" with the **Cloud** and **Jira** filters. Before you choose, check:

1. **Support.** The listing says who supports the app. "Unsupported" means nobody has promised to fix it.
2. **Where notes are stored.** Look for the **Runs on Atlassian** badge, or read the **Privacy & Security** tab.
3. **Images.** Some gadgets only show images that are already at a public web address.
4. **Who can edit.** Ideally, only people who can edit the dashboard.
5. **A way back.** Saved versions matter when several people edit one note.

## Moving notes from one gadget to another

Dashboards don't move gadget text for you, so plan on a few minutes for each note.

1. **List what you have.** Open each shared dashboard and note which gadgets hold text. Ask the owners of dashboards you can't edit.
2. **Keep a copy first.** Paste each note into a Confluence page. If anything goes wrong, you still have the text and the images.
3. **Add the new gadget beside the old one.** Keep both until the new one is checked.
4. **Copy and paste.** Select the text in the old gadget, not its settings, and paste it into the new one. Check headings, tables and links.
5. **Save the images again.** Pasted images are often dropped or still load from their old address.
6. **Check as someone else.** Ask a colleague who can only view the dashboard to open it, in light and dark themes.
7. **Remove the old gadget.**

Raw HTML rarely survives a move, and that is usually deliberate: HTML in a gadget can run scripts for everyone who opens the dashboard.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Jira Cloud have a text gadget for dashboards?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Atlassian closed the request for a supported text gadget (JRACLOUD-21965) as Won't Do. You can install a Marketplace text gadget (our Rich Text Notes, Links & Countdown Gadget is in Marketplace review), show a work item in a Filter Results gadget, or use a Confluence page."
      }
    },
    {
      "@type": "Question",
      "name": "How do I move notes from one Jira dashboard gadget to another?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keep a copy of each note, add the new gadget beside the old one, copy and paste the text, upload the images again, check it as someone with view access, then remove the old gadget."
      }
    }
  ]
}
</script>
