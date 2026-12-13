# Team Calendar & Leave Planner — User Guide

**Works in:** Confluence Cloud (a space page and a macro you can put on any page)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. Calendars and events are kept in your site's Forge app storage.
**Cloud:** commercial Confluence Cloud only. Not offered for Atlassian Government Cloud.

Shared calendars for each Confluence space: leave, travel, on call, shifts and releases in one month, week or agenda view, with a "Who's away" strip for today and tomorrow. Anyone who can view the space sees its calendars; anyone who can add pages to it can add events. Put the calendar on any page with the macro.

![Team Calendar & Leave Planner](./assets/team_calendar_prod_clean.png)

---

## Your first calendar

1. In the space, open **Apps → Team Calendar & Leave Planner**.
2. If you are a space admin, press **Create this space's first calendar**. It is named after the space and comes with six event types: Leave, Travel, On call, Shift, Release and Event.
3. Everyone else sees "This space has no calendar yet. Ask a space admin." until an admin creates one.

## Who can do what

The app follows each space's own permissions. It checks them every time you use it and stores nothing about who you are.

| You can, in Confluence | You can, in the calendar |
| --- | --- |
| View the space | See its calendars and events, and export them. |
| Add pages to the space | Also add, edit and delete events, and import files. |
| Administer the space | Also create, rename, archive and delete calendars, and edit event types. |

A macro that shows calendars from several spaces checks each space separately. Calendars from a space you can't view are left out, and the macro says how many.

## Adding events

Press **New event**, or select days on the grid:

- **With a mouse:** drag across the days.
- **With a keyboard:** use the arrow keys to move between days, hold **Shift** with the arrow keys to select several days, and press **Enter**.
- Press **n** for a new event on the focused day, and **t** to go back to today.

Each event has a title (up to 120 characters), a type, dates, and optionally who it is about (up to 120 characters, with suggestions from names already used in that calendar), notes (up to 1,000 characters) and a link (`http://`, `https://` or a `/wiki/` path, up to 500 characters). An event can span up to 92 days.

- **All-day events** are dates. They show on the same days for everyone, wherever they are.
- **Timed events** show in each viewer's own time zone, with the zone's abbreviation next to the time.

A calendar holds up to 400 events in any one month. Click an event to change or delete it. If someone else changed it after you opened it, the app says so instead of overwriting their change; reload to see it.

What you type into an event that you haven't saved yet is kept in your browser. If you close the dialog by accident, the app offers it back the next time you open it.

## Repeating events

Choose **Repeat**:

- **Weekly** on the weekdays you tick, every 1 to 4 weeks;
- **Monthly** on the start date's day of the month;
- **Yearly** on the start date.

A repeat ends never, on a date, or after up to 520 times. A calendar holds up to 200 repeating events.

- A monthly repeat on the 29th, 30th or 31st skips months without that day, and a yearly repeat on 29 February skips other years.
- A timed repeating event keeps its time of day in the time zone it was created in, so a 09:30 stand-up stays at 09:30 when the clocks change.
- When you change or delete one occurrence, choose **This event only** (that day becomes a separate event and the others stay as they are) or **All events**. There is no "this and following" option.
- Views show up to 2,000 repeats at once. A range with more says so and shows the first 2,000.

## Views and filters

- **Month**, **Week** and **Agenda** (the next 30 days).
- **Who's away** lists today's and tomorrow's events whose type is marked **Away** (Leave and Travel by default).
- The chips above the grid show or hide each calendar and each event type.
- **Week starts** Monday or Sunday.

Your view, week start and filters are kept in your browser for next time. Every event shows its type's letter as well as its colour.

## The macro

1. Edit a page, insert **Team Calendar & Leave Planner** and publish. It shows the space's calendars in month view.
2. People who can add pages to the space see **New event** and can add, edit and delete events right on the page.
3. People who can edit the page see **Options**. There you choose:
   - up to 10 calendars, including calendars from other spaces you can view (type the other space's key and press **Find calendars**);
   - the default view;
   - whether to show who's away;
   - the macro's height, from 320 to 1,200 pixels.

When a page is exported to PDF or shown where apps can't run, Confluence shows its own placeholder instead of the calendar.

## Managing calendars

Space admins open **Manage calendars** on the space page.

- A space can have up to 20 calendars. Each has a name (up to 60 characters) and one of 12 colours.
- **Archived** calendars are read-only and hidden from the views and filters.
- **Event types:** a calendar has 1 to 12 types, each with a name, colour, one-letter label, whether new events of that type are all-day, and whether it appears in **Who's away**. A type that events still use can't be removed; the app says how many events use it.
- **Delete** asks you to type the calendar's name. It then removes the calendar and every event in it, in steps, showing progress. Export first if you might need the events again.

## Import

Contributors open **Import** on the space page and choose a file:

- **`.ics`**, exported from Google Calendar, Outlook, Apple Calendar or another calendar app. The app reads each event's title, start and end (or duration), description and link, and repeats that match the rules above.
- **`.csv`** with this header row: `Title, Start, End, All day, Type, Who, Notes, Link`. For all-day rows (`All day` is `Yes`), Start and End are dates (`2026-12-21`); otherwise they are `2026-12-21 09:30` in your time zone, or a UTC time ending in `Z`.

Files are read in your browser. A file can be up to 1 MB and hold up to 2,000 events. Before anything is saved, a preview lists the events that will be imported and the ones that will be skipped, with the reason for each, such as a time zone the browser doesn't know. An event that repeats in a way the app can't store is imported as its first occurrence only, and the preview says so. Choose the calendar and the event type for the imported events, then press **Import**.

Events are saved in batches of 50; each batch is saved whole or not at all. If an import stops part-way, choose the same file again and press **Resume import**: it carries on after the last saved batch, without duplicating events.

**Moving from another calendar app:** export your calendar from it as an `.ics` file, then import that file here.

## Export

Anyone who can view the space opens **Export**, picks a calendar and a date range, and downloads:

- **`.ics`** with repeating events kept as repeats, to import into another calendar app;
- **`.csv`** with each repeat as its own row (up to 2,000 repeats per export), for spreadsheets. Cells that start with `=`, `+`, `-` or `@` get a leading `'` so spreadsheets don't run them as formulas.

## Not supported

- Calendar feeds or subscriptions (iCal URLs), and two-way sync with Google or Outlook.
- Picking people from Confluence: **Who** is plain text.
- Notifications and reminders.

## Uninstalling

Uninstalling the app deletes its stored calendars and events with the installation. Export any calendar you want to keep first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the calendars, event types, events, repeating events and each macro's display options. |
| `read:space:confluence` | Check, as you, whether you can view, add pages to or administer the space, so you see and change only what Confluence already lets you. Also find a space by its key in the macro options. |
| `read:page:confluence` | Check, as you, whether you can edit the page a macro is on, to decide whether to show **Options**. No page content is read. |

Every Confluence call is made with your own permissions, and nothing from those calls is stored.

## FAQ

**Does our calendar data pass through your servers?** No. The app has no outbound network access; everything stays in your site's Forge app storage.

**Does the app store who people are?** No. It stores no Atlassian account IDs, names or email addresses of its own. Whatever someone types into an event, such as a name in **Who**, is stored as they typed it.

**Can people outside the space see its calendar through a macro on another space's page?** No. Each viewer's access to each calendar's space is checked every time.
