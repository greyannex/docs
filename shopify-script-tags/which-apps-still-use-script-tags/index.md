---
title: "Which Shopify apps still load through script tags? A sample of 97 stores (December 2026)"
description: "90 of 97 well-known Shopify stores still load at least one app through a legacy script tag that stops on March 1, 2027. The apps that show up most, and how to check your own store."
date: 2026-12-08
last_modified_at: 2026-12-08
---

# Which Shopify apps still load through script tags? A sample of 97 stores (December 2026)

**Published by Grey Annex (`https://greyannex.com`) · Data collected December 8, 2026**

Shopify stops loading app script tags on storefronts on **March 1, 2027** ([what changes and how to check one store](../)). We checked the public home pages of 125 well-known direct-to-consumer brands to see how many still depend on them three months before the cutoff.

## The short answer: almost all of them

| | Stores |
|---|---|
| Brands checked | 125 |
| Shopify stores we could read | **97** |
| Still loading at least one app through a script tag | **90 (93%)** |
| Already loading some apps through app embeds as well | 77 |
| Not Shopify stores | 22 |
| Could not be read (refused, rate-limited, unreachable) | 6 |

Across the 97 stores we found **567 scripts** still injected through script tags: a median of **6 per store**, and up to 15 on a single store. Most stores are part-way through the change: 77 of them load some apps the new way, through app embeds, while others still use script tags.

## Apps most often still loading through a script tag

The number of stores in the sample where the app's script still loads through a script tag:

| App | Stores |
|---|---|
| Attentive | 26 |
| Yotpo | 21 |
| Global-e | 19 |
| Recharge | 16 |
| Klaviyo | 16 |
| Rebuy | 16 |
| GovX ID | 15 |
| Rise.ai | 13 |
| Gorgias | 12 |
| AMP (Back in Stock) | 12 |
| Snapchat Ads | 11 |
| Bazaarvoice | 11 |
| NoFraud | 11 |
| Redo | 8 |
| Retention.com | 7 |
| AfterShip | 6 |
| Signifyd | 6 |
| Rakuten Advertising | 6 |

A further set of scripts load from shared hosting (a CloudFront domain on 23 stores, Shopify's own CDN on 15, Amazon S3 and Google Cloud Storage on others), where the host alone doesn't name the app.

**How to read this table.** It counts stores, not apps. An app on this list may already offer an app embed: what the table shows is that on these stores its script still arrives through a script tag. That can mean the app hasn't moved yet, or that it has but the store hasn't switched on the new app embed. Either way, on March 1, 2027 Shopify stops injecting that script on those stores, unless something changes before then. If you use one of these apps, check your own store and ask the app's support what you need to do.

## Check your own store

- **One store, by hand:** open the home page, view the page source and search for `asyncLoad`. Every address in that list is a script tag that stops on March 1. [Step-by-step guide](../).
- **One store, automatically:** [Check a Shopify store for script tags (no app install)](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-a-shopify-store-for-script-tags-no-app-install).
- **Many stores (agencies, partners):** [Bulk script tag audit for agency client Shopify stores](https://apify.com/fabricable_steel/shopify-app-watch/examples/bulk-script-tag-audit-for-agency-client-shopify-stores).
- **App developers checking their merchants:** [Check which merchants still load your app via script tag](https://apify.com/fabricable_steel/shopify-app-watch/examples/check-which-merchants-still-load-your-app-via-script-tag).

## Method

- **Sample:** 125 well-known direct-to-consumer brands across fashion, beauty, food and drink, home and accessories, chosen because they are widely known. It is not a random sample of all Shopify stores, and large brands may be more or less migrated than smaller shops.
- **What was read:** each store's public home page only, after checking its robots.txt, under an honest bot name (`ShopifyAppWatch`), with no logins, proxies or app installs. Stores that refused or asked us to slow down were counted as unread, not retried.
- **How a script tag is identified:** Shopify injects every script tag into the page head through a function called `asyncLoad`; theme app extensions (app embeds) load from `cdn.shopify.com/extensions/`. Both are in the public HTML of any storefront. Scripts are matched to apps by their host; hosts we can't name are counted under the host.
- **Scope:** storefront home pages only. Scripts that run only on product, cart or Order status pages, or only in the admin or checkout, are not counted.
- **Tool:** [Shopify App Watch](https://apify.com/fabricable_steel/shopify-app-watch), store audit mode. We plan to repeat the check in early February 2027 to see how much has moved before the deadline.

Sources for the deadline: Shopify's [script tag deprecation page](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation) and [storefront script tags guide](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront).
