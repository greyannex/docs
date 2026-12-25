---
title: "Inactive User & License Seat Optimizer: find unused Jira and Confluence seats"
description: "Upload the user export from your Atlassian admin site to see who has stopped signing in and what their seats cost. Names and emails are never stored."
---

# Inactive User & License Seat Optimizer — User Guide

**See which Jira and Confluence seats nobody uses, before you renew.** Upload the user export from your Atlassian admin site. The app lists people who haven't been active for as long as you choose, and what their seats cost.

- No API token and no browser extension
- Names and emails are read in your browser and never stored
- It never removes anyone: you act on the list yourself

[View Inactive User & License Seat Optimizer on Atlassian Marketplace](https://marketplace.atlassian.com/apps/1585311534). No charge for up to 10 users, then $0.39 per user a month.

![Inactive User & License Seat Optimizer](./assets/seat_auditor_prod_clean.png)

**Works in:** Jira, and Confluence once an admin connects it ([how](#use-it-in-confluence)). For admins.

**New starters:** When your CSV includes an **Added date** column, users who were just added and haven't signed in yet are listed in their own **New, not signed in yet** table and excluded from dormant counts and savings. The app runs on Atlassian's own servers with no outbound network access, so it can't send anything to outside ones.

---

## Quick start

1. In **admin.atlassian.com**, open **Directory → Users** and choose **Export users**.
2. Open **Inactive User & License Seat Optimizer**: **Jira settings → Apps → Inactive User & License Seat Optimizer**, or Confluence **General configuration → Inactive User & License Seat Optimizer**.
3. Upload the CSV (or click **Load example** to try it with sample data). The app detects the **Account id**, **Name**, **Email**, **Status** and optional **Added date** columns, plus the last-active column for each product. Correct any column, and the **Date format**, if needed.
4. Tick the product whose seats you are reviewing. If you tick several, a user counts as dormant only if they are inactive in all of them. Empty cells and "Never" count as never active.
5. Choose the **Currency**, enter the fallback **Seat cost per user / month** (or set separate monthly prices per product under **Monthly price per product**), and **Dormant after (days)**, which defaults to 90.
6. Optionally list accounts under **Never flag these accounts**, one account id or email per line: bots, service accounts, executives, people on leave.
7. Click **Find dormant users**. The app follows your site's light or dark theme automatically.

The result lists dormant users with days inactive and the monthly and yearly savings. Free roles and suspended/deactivated users are excluded from paid savings.

![Uploading a CSV export and configuring columns and product pricing](./assets/seats_upload_light.png)

![Dormant users and separate New, not signed in yet table with savings](./assets/seats_results_light.png)

## Safety

- The minimum dormancy threshold is 14 days, so people back from a short holiday are never flagged.
- Nothing is changed in your organisation. Confirm each user in admin.atlassian.com before removing access.
- The user CSV and any side-by-side comparison run **strictly in your browser**. Nothing in the CSV is uploaded to external servers or stored in Forge storage.
- The "never flag" list and column preferences are kept in your browser only.

## What is stored

Only your seat cost, your threshold, and the totals of the last audit: user counts, the dormant count and the savings. The user list itself, including names, emails and account IDs, is never stored.

## Limits

| Limit | Value |
| --- | --- |
| Dormant users per audit | 10,000 |
| Users shown on screen | 1,000 |
| Dormancy threshold | 14 to 3,650 days |
| "Never flag" entries | 500 |

## Use it in Confluence

The app works in Jira as soon as it's installed. To add it to Confluence on the same site, an admin opens **admin.atlassian.com → Apps → Connected apps → Connections** and connects Confluence. Very early installs (version 2.0.0) need updating first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Save your settings and the last audit's totals. |

The app calls no Jira or Confluence API. Jira and Confluence don't expose last-active dates, so the export is the source.

## FAQ

**Why do I need to upload a CSV?** Last-active dates are only available in the admin.atlassian.com user export.

**Are the savings exact?** They are an estimate from the cost you enter. Your actual bill depends on your Atlassian plan and tier.

**What happens if the licence lapses?** Audits and saving settings are refused until the licence or trial is active again.
