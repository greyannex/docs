---
title: "Which AI crawlers do news sites block? 57 major publishers' robots.txt (December 2026)"
description: "Of 57 major news sites, 53% block GPTBot, 75% block ClaudeBot and none block Googlebot. How publishers treat AI training bots versus AI search bots, and how to check any site."
date: 2026-12-08
last_modified_at: 2026-12-08
---

# Which AI crawlers do news sites block? 57 major publishers' robots.txt (December 2026)

**Published by Grey Annex (`https://greyannex.com`) · Data collected December 8, 2026**

We read the robots.txt files of 60 major English-language and European news sites and checked what they tell 20 AI crawlers, by each crawler's documented name. Three robots.txt files couldn't be read, which leaves **57 publishers**.

## The short answer

Most big publishers now block AI *training* crawlers, but far fewer block the bots that put their articles into AI *search* answers. None block Google's or Bing's ordinary search crawlers.

| Crawler | What it's for | Publishers blocking it |
|---|---|---|
| Bytespider (ByteDance) | Training | 44 of 57 (77%) |
| ClaudeBot (Anthropic) | Training | 43 (75%) |
| CCBot (Common Crawl) | Training datasets | 43 (75%) |
| anthropic-ai (Anthropic, older name) | Training | 39 (68%) |
| Applebot-Extended (Apple) | Training opt-out | 35 (61%) |
| PerplexityBot (Perplexity) | AI search | 35 (61%) |
| Meta-ExternalAgent (Meta) | Training | 34 (60%) |
| Google-Extended (Google) | Gemini training opt-out | 31 (54%) |
| GPTBot (OpenAI) | Training | 30 (53%) |
| Amazonbot (Amazon) | Training and Alexa answers | 29 (51%) |
| Claude-SearchBot (Anthropic) | AI search | 28 (49%) |
| Claude-User (Anthropic) | Fetches a page a user asked about | 27 (47%) |
| Perplexity-User (Perplexity) | Fetches a page a user asked about | 26 (46%) |
| DuckAssistBot (DuckDuckGo) | AI answers | 24 (42%) |
| ChatGPT-User (OpenAI) | Fetches a page a user asked about | 22 (39%) |
| cohere-training-data-crawler (Cohere) | Training | 21 (37%) |
| MistralAI-User (Mistral) | Fetches a page a user asked about | 19 (33%) |
| **OAI-SearchBot (OpenAI)** | **ChatGPT search results** | **15 (26%)** |
| Googlebot, Bingbot | Ordinary search | 0 |

Looking at each publisher as a whole:

- **Training bots:** 7 of 57 block every AI training crawler we checked, 41 block some of them, and 9 block none.
- **AI search and user-requested fetches:** 38 block at least one; 19 block none.
- **llms.txt:** only 4 of the 57 publish one.

## What stands out

- **ChatGPT search is the AI search bot publishers block least.** OpenAI separates training (GPTBot) from ChatGPT search (OAI-SearchBot). Half the publishers block the first; only about a quarter block the second. Publishers that want to stay out of model training but stay citable in ChatGPT answers do it this way.
- **Anthropic's and Perplexity's crawlers are blocked more often than OpenAI's.** ClaudeBot is blocked by 75% and PerplexityBot by 61%, against 53% for GPTBot.
- **Many rules name old or retired bots.** 39 still block `anthropic-ai`, a name Anthropic no longer documents as its crawler, which suggests many lists were copied once and not maintained.

## Two limits worth knowing

- **robots.txt is a request, not a wall.** This table shows what each site *asks* each crawler to do. Many sites also block bots at the network level (Cloudflare and others), which robots.txt doesn't show. We don't test that: we read each site under our own honest bot name and never pretend to be GPTBot or any other crawler.
- **Some sites refused us too.** 14 of the 60 refused our crawler's request for their home page or disallowed it in robots.txt. Their robots.txt rules are still counted above, because robots.txt itself was readable.

## Check any list of sites

- **The same check, ready to run:** [Which AI crawlers do major news sites block?](https://apify.com/fabricable_steel/ai-readiness-audit/examples/which-ai-crawlers-do-major-news-sites-block) Swap in your own publishers, competitors or clients. One row per site, with every crawler's status, llms.txt, sitemap and a 0-100 AI readiness score.
- **The tool:** [AI Readiness Audit on Apify](https://apify.com/fabricable_steel/ai-readiness-audit), $5 per 1,000 sites; sites it can't read are free.

## Method

- **Sites:** 60 widely read news sites in the US, UK, Europe, Asia and Australia, chosen for reach, not at random. Results for smaller or local publishers may differ.
- **What was read:** each site's robots.txt and home page, once, under an honest bot name, after checking robots.txt. No logins, proxies or impersonation.
- **How a crawler counts as blocked:** the site's robots.txt disallows that crawler's documented user-agent from the home page, either by name or through a catch-all rule. "Allowed" means robots.txt doesn't stop it.
- **Date:** December 8, 2026. Robots.txt files change often; run the check again for current results.
