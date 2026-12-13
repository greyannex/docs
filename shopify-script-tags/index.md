---
title: "Shopify script tags stop on March 1, 2027: how to check which apps on a store will break"
description: "Shopify stops loading storefront script tags on March 1, 2027, with no warning banner for merchants. How to check one store by hand, or a whole list of stores at once."
date: 2026-12-08
last_modified_at: 2026-12-13
---

# Shopify script tags stop on March 1, 2027: how to check which apps on a store will break

**Published by Grey Annex (`https://greyannex.com`) · December 2026**

On **March 1, 2027** Shopify stops loading app *script tags* on storefronts. Any app that still puts its code on a store that way simply stops working there: a reviews widget disappears, a loyalty launcher stops showing, a pop-up or tracking script goes quiet. The checkout and the theme keep working, so nothing looks broken until someone notices a missing feature.

Shopify's own plan once included a banner warning merchants about apps that use script tags. Shopify has since said it will not show that banner for now, so most stores will not get a warning in the admin.

## The dates

| Date | What happens |
|---|---|
| October 1, 2026 (passed) | Apps can no longer create or update script tags. Existing ones keep running. |
| **March 1, 2027** | Shopify stops injecting script tags into storefront pages, on every API version. |

Script tags on the Order status page were on an earlier, separate schedule and have already stopped for Plus stores. Source: Shopify's [script tag deprecation page](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation) and [changelog](https://shopify.dev/changelog/online-store-script-tags-deprecation).

## What replaces them

Apps are meant to move their storefront code into an **app embed** in a theme app extension. For a merchant that usually means two things: the app ships an update, and someone turns its app embed **on** in the theme editor (Online Store → Themes → Customize → App embeds). An app that has moved but whose embed is switched off is just as invisible as one that never moved.

## Check one store by hand (free, two minutes)

1. Open the store's home page in a desktop browser.
2. View the page source (right-click → *View page source*).
3. Search for `asyncLoad`. Shopify injects script tags through a small function with that name, holding a list of script addresses (`var urls = [...]`).
4. Each address in that list is a script that stops on March 1, 2027. The host name usually tells you the app (for example `js.smile.io` is Smile loyalty).
5. If there is no `asyncLoad` list, no app on that page uses a script tag.

For each app you find: check that you have its latest version, turn on its app embed in the theme editor, and ask the app's support whether it has moved off script tags. If it has not and will not, plan a replacement before March.

## Check a list of stores at once

If you look after many stores (an agency, a Shopify Plus partner, an app maker checking its own install base), checking each by hand is slow. **Shopify App Watch** does the same check for a list of stores and returns one row per store:

- whether the store breaks on March 1 (`breaks_on_march_1`)
- each script that loads through a legacy script tag, and the app it belongs to
- which apps already load the supported way, through theme app extensions
- the store's theme name, base theme and version

It reads only each store's public home page, after asking the store's robots.txt, under its own name: no logins, no proxies, nothing installed on the store. Stores that cannot be read are listed and not charged. The price is $2 per 1,000 stores on the Apify Store.

- **One store:** [Check a Shopify store for script tags (no app install)](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-a-shopify-store-for-script-tags-no-app-install).
- **Agency client stores:** [Bulk script tag audit for agency client Shopify stores](https://apify.com/fabricable_steel/shopify-app-watch/examples/bulk-script-tag-audit-for-agency-client-shopify-stores). Replace the example stores with yours and press Start.
- **App developers:** [Check which merchants still load your app via script tag](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-which-merchants-still-load-your-app-via-script-tag).
- **The tool:** [Shopify App Watch on Apify](https://apify.com/fabricable_steel/shopify-app-watch). It also scores App Store apps for neglect risk and lists apps added to or removed from the App Store.

## How many stores are affected?

In a December 13, 2026 check of 278 well-known Shopify stores, 253 (91%) still loaded at least one app through a script tag, with a median of 5 such scripts per store. See [which apps still load through script tags](./which-apps-still-use-script-tags/) for the apps that showed up most and how we checked.

## Questions

**Is this the same as the January 1, 2027 deadline?** No. That one is about how public apps authenticate to Shopify's Admin API: apps that haven't moved to expiring offline access tokens by January 1, 2027 are delisted from the App Store and blocked from new installs, and from April 1, 2027 their Admin API requests are rejected. It happens on the app's servers, so it can't be seen from a storefront, and the checks on this page don't cover it. If an app you rely on is delisted in January, ask its developer about both deadlines. To see which apps leave the App Store, [track apps added to and removed from the Shopify App Store](https://apify.com/fabricable_steel/shopify-app-watch/examples/track-apps-added-to-and-removed-from-the-shopify-app-store). Source: Shopify's [access token documentation](https://shopify.dev/docs/apps/auth/access-token-types/offline).

**Does this affect my checkout?** Storefront script tags load on storefront pages. Checkout has its own extension system, and script tags on the Order status page were retired earlier on a separate schedule.

**Will pinning an older API version help?** No. Shopify applies the change to every API version.

**My app's support says they've moved. Am I safe?** Only if the new app embed is turned on in your live theme. Check the theme editor, then run the check above again: the script should be gone from the `asyncLoad` list and the feature should still work.

**I build Shopify apps. Where is the migration guide?** Shopify's [storefront script tags guide](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront) covers moving to app embed blocks and web pixels.
