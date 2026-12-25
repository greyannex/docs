---
title: "Confluence team calendar and leave planner (space-permission aware)"
description: "Track team leave, travel, on-call, shifts, and releases in a Confluence Cloud space calendar with repeating events and .ics/.csv import and export."
---

# Confluence team calendar and leave planner

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

You can run shared leave, travel, on-call, shift, and release calendars inside each Confluence space with a space-permission-aware Forge app, or maintain a date table on a Confluence page by hand.

---

## Shared team calendars right inside each Confluence space

**Team Calendar & Leave Planner** gives every Confluence space its own space page and embeddable page macro, with **Month**, **Week**, and **Agenda** views plus a **Who's away** strip for today and tomorrow.

![Team Calendar & Leave Planner](/assets/team_calendar_prod_clean.png)

### Key features

- **Follows Confluence space permissions:** viewers see and export calendars; contributors add, edit, delete, and import events; space admins manage up to 20 calendars and 12 event types per calendar.
- **Multi-space macro:** display up to 10 calendars on any page, including calendars from other spaces each viewer is allowed to see (calendars a viewer cannot access are left out).
- **Repeating events:** weekly (chosen weekdays, every 1–4 weeks), monthly, and yearly repeats (up to 520 occurrences), preserving local wall-clock time across daylight saving changes. Edit or delete **This event only** or **All events**.
- **Import & export:** import `.ics` or `.csv` files (up to 1 MB / 2,000 events) with a preview before saving and resumable 50-event batches. Export `.ics` (preserving repeats) or formula-safe `.csv`.
- **Keyboard & drag creation:** drag across days, or use arrow keys + `Shift` + `Enter`, `n` for new event, `t` for today.

### Limits & what is not supported

- Commercial Confluence Cloud only (not Atlassian Government Cloud).
- No iCal feed/subscription URLs, two-way Google/Outlook sync, user-picker mentions (**Who** is plain text), or email notifications/reminders.
- Up to 400 events per calendar per month and 200 repeating events per calendar.
- **Zero external egress:** runs entirely on Atlassian Forge with no outbound network access and no stored Atlassian account IDs of its own.

[Read the full Team Calendar & Leave Planner guide](/TEAM_CALENDAR_GUIDE.html)

---

## Without an app

1. Create a Confluence page with a table listing **Person**, **Type**, **Start date**, **End date**, and **Notes**.
2. Sort rows manually by start date and update the table whenever leave or shift dates change.

**Trade-off:** a static table has no month/week calendar grid, no repeating events, no automatic **Who's away** summary, and no `.ics` import or export.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can people outside a restricted space see its calendar via a macro on another page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Each viewer's access to every calendar's space is checked separately every time the macro loads."
      }
    },
    {
      "@type": "Question",
      "name": "Can I import an existing .ics or .csv calendar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Contributors can preview and import .ics or .csv files up to 1 MB and 2,000 events in resumable batches of 50."
      }
    },
    {
      "@type": "Question",
      "name": "Does Team Calendar sync two-way with Google Calendar or Outlook?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Two-way sync, iCal subscription URLs, and reminders are not supported; use .ics import and export instead."
      }
    }
  ]
}
</script>
