---
title: "Which Shopify apps still load through script tags? 278 stores tracked to the March 1, 2027 cutoff"
description: "253 of 278 well-known Shopify stores (91%) still load at least one app through a legacy script tag that stops on March 1, 2027. The apps that show up most, monthly re-checks, and how to check your own store."
date: 2026-12-08
last_modified_at: 2026-12-13
---

# Which Shopify apps still load through script tags? 278 stores tracked to the March 1, 2027 cutoff

**Published by Grey Annex (`https://greyannex.com`) · First check December 8, 2026 · Updated December 13, 2026 · Re-checked monthly until the cutoff**

Shopify stops loading app script tags on storefronts on **March 1, 2027** ([what changes and how to check one store](../)). We check the public home pages of well-known direct-to-consumer brands to see how many still depend on them, and re-check the same stores each month.

## Where things stand: 91% of stores still depend on script tags

| | Stores |
|---|---|
| Brands checked | 556 |
| Shopify stores we could read | **278** |
| Still loading at least one app through a script tag | **253 (91%)** |
| Also loading some apps through app embeds | 240 |
| Not Shopify stores | 168 |
| Could not be read (refused, blocked by robots.txt, rate-limited, unreachable) | 110 |

Across the 278 stores we found **1,461 scripts** still injected through script tags: a median of **5 per store**, and up to 16 on a single store. Per-store results: [download the CSV](stores-2026-12-13.csv).

## Little has moved since December 8

We first checked 97 of these stores on December 8. On December 13 all 97 were read again:

| | December 8 | December 13 |
|---|---|---|
| Stores still loading at least one script tag | 90 | 90 |
| Scripts loading through script tags | 567 | 560 |
| Stores that removed every script tag | | 0 |

Seven stores dropped a script; none finished the move. With about eleven weeks to the cutoff, most stores in this sample still have work to do. The next check is in early January 2027.

## Apps most often still loading through a script tag

The number of stores (of 278) where the app's script still loads through a script tag:

| App | Stores |
|---|---|
| Attentive | 57 |
| Yotpo | 47 |
| Global-e | 46 |
| Recharge | 40 |
| NoFraud | 34 |
| Rise.ai | 34 |
| Rebuy | 34 |
| Gorgias | 32 |
| GovX ID | 31 |
| Klaviyo | 29 |
| Bazaarvoice | 27 |
| Rakuten Advertising | 24 |
| Signifyd | 22 |
| Snapchat Ads | 21 |
| AMP (Back in Stock) | 20 |
| Retention.com | 19 |
| Redo | 16 |
| AfterShip | 15 |
| Superfiliate | 13 |
| Social Snowball | 11 |

A further set of scripts load from shared hosting (a CloudFront domain on 40 stores, Shopify's own CDN on 38, Google Cloud Storage and Amazon S3 on others), where the host alone doesn't name the app.

**How to read this table.** It counts stores, not apps. An app on this list may already offer an app embed: what the table shows is that on these stores its script still arrives through a script tag. That can mean the app hasn't moved yet, or that it has but the store hasn't switched on the new app embed. Either way, on March 1, 2027 Shopify stops injecting that script on those stores, unless something changes before then. If you use one of these apps, check your own store and ask the app's support what you need to do.

## Check your own store

- **One store, by hand:** open the home page, view the page source and search for `asyncLoad`. Every address in that list is a script tag that stops on March 1. [Step-by-step guide](../).
- **One store, automatically:** [Check a Shopify store for script tags (no app install)](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-a-shopify-store-for-script-tags-no-app-install).
- **Many stores (agencies, partners):** [Bulk script tag audit for agency client Shopify stores](https://apify.com/fabricable_steel/shopify-app-watch/examples/bulk-script-tag-audit-for-agency-client-shopify-stores).
- **App developers checking their merchants:** [Check which merchants still load your app via script tag](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-which-merchants-still-load-your-app-via-script-tag).

## Method

- **Sample:** 556 well-known direct-to-consumer brands across fashion, beauty, food and drink, home, pets, baby, outdoor and accessories: the 125 first checked on December 8 plus 431 added on December 13. They were chosen because they are widely known, not at random, and large brands may be more or less migrated than smaller shops. Sites that turned out not to run Shopify are left out of every count.
- **What was read:** each store's public home page only, after checking its robots.txt, under an honest bot name (`ShopifyAppWatch`), with no logins, proxies or app installs. Stores that refused or asked us to slow down were counted as unread, not retried.
- **How a script tag is identified:** Shopify injects every script tag into the page head through a function called `asyncLoad`; theme app extensions (app embeds) load from `cdn.shopify.com/extensions/`. Both are in the public HTML of any storefront. Scripts are matched to apps by their host; hosts we can't name are counted under the host.
- **Scope:** storefront home pages only. Scripts that run only on product, cart or Order status pages, or only in the admin or checkout, are not counted.
- **Tool:** [Shopify App Watch](https://apify.com/fabricable_steel/shopify-app-watch), store audit mode. The same list is re-checked at the start of each month until March 1, 2027, and this page is updated with each check.

Sources for the deadline: Shopify's [script tag deprecation page](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation) and [storefront script tags guide](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront).
