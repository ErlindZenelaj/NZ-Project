# Local search and launch checklist

## Workshop details

The current public website lists Auto Ngjyrosje Naseri in Greikoc, Therandë. The municipality confirms Greikoc belongs to Suharekë. The revised site uses Greikoc, Suharekë (Therandë), Kosovo and the first telephone from the existing public site. The same phone appears in the footer and the homepage’s AutoBodyShop data. The address uses locality-level detail. The Maps link reuses the listing identifier from the existing embedded map. Confirm the door-side pin, primary phone, street or official address and opening hours against the owner’s Business Profile. Add verified street and hours to the visible contact details and JSON-LD together. The site has no separate collision-repair page pending owner confirmation of the work it should cover.

Sources are the [current public site](https://autongjyrosjenaseri.com/), [municipality of Suharekë](https://suhareke.rks-gov.net/news/zgjedhen-kryetari-dhe-perfaqesuesit-e-fshatit-greikoc/) and [existing Maps listing link](https://www.google.com/maps?cid=1931164766515075536).

## What a plain HTTP client receives

The Angular development preview returned these responses before any browser JavaScript ran. The canonical links use the production domain. Each equivalent page pair links to both languages. The Albanian member is also the default alternate.

| Path | Status | HTML language | H1 | Canonical path |
|---|---:|---|---|---|
| `/` | 200 | sq | Ngjyrosje dhe riparim veturash në Suharekë. | `/` |
| `/en/` | 200 | en | Car painting and repair in Suharekë. | `/en/` |
| `/ngjyrosje-veturash/` | 200 | sq | Ngjyrosje veturash në Suharekë | `/ngjyrosje-veturash/` |
| `/en/car-painting/` | 200 | en | Car painting in Suharekë | `/en/car-painting/` |
| An unknown path | 404 | | | |

The homepage responses contain the location, service descriptions, quote form, directions link, project captions and AutoBodyShop JSON-LD. The service responses contain original text on partial and full repaints, what affects a quote and how to arrange an inspection. The sitemap lists the four canonical URLs. The Vercel configuration serves Angular’s static `dist/carpainting/browser` output with trailing slashes. Unknown paths use the host’s 404 behavior and `404.html`. At launch, inspect the generated files and repeat the checks against the live host, including slash redirects and the missing-page status. [Angular static rendering](https://angular.dev/guide/prerendering) · [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json) · [Google language alternates](https://developers.google.com/search/docs/specialty/international/localized-versions)

A 390 px Chrome development session recorded roughly 90 ms of LCP and less than 0.001 CLS on loopback. The model downloaded only after activating 3D. These are unthrottled development measurements. On the authorized production release, run mobile Lighthouse on both homepages and a service page, record its LCP and CLS and verify the 3D model request stays deferred. Use field data for 75th-percentile LCP, INP and CLS.

## Search access

On 29 November 2026, the current production homepage returned 200 to an ordinary request and requests identifying as Googlebot, bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot. Production `robots.txt` returned 200, blocked `/admin/` only and named the sitemap. The live home response was an empty Angular app shell before JavaScript, and `/en/` and an unknown path returned 404. The user-agent probes establish public access from the test client. Confirm genuine crawler access after release using Search Console inspection, Bing inspection and any available hosting logs. Match observed requests against published IP ranges or verified DNS where the provider supports it. Review request challenges or IP restrictions if logs show blocks.

The existing robots policy stays in effect. Review model-training controls as a separate owner decision, per provider. [Google crawler verification](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) · [Bingbot verification](https://www.bing.com/webmasters/help/how-to-verify-bingbot-3905dc26) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

## Owner checklist

- **Google Business Profile.** Claim or verify the existing profile. Confirm the exact business name, full address, entrance pin, primary phone, regular and holiday hours, relevant primary category and actual services. Add the homepage and upload original storefront, workshop and project photos. Ask customers for honest reviews after completed work. Record the current numbers before changing the profile. [Google Business Profile guidelines](https://support.google.com/business/answer/3038177)
- **Google Search Console.** Verify the domain and submit `/sitemap.xml`. Inspect the four URLs, request indexing after release and check whether Google selects their stated canonicals. Use the mobile Core Web Vitals report for field performance.
- **Bing Webmaster Tools.** Verify the property, submit the same sitemap and inspect the two languages and service URLs for crawl or indexing issues. Review Bing search performance and AI citation reporting where available.
- **First month.** Record clicks, impressions and landing pages for brand searches such as “Auto Ngjyrosje Naseri” and separate non-brand searches. Group Suharekë, Suhareka, Therandë and Greikoc together, and report Kosovo-wide paint and repair terms separately. Use Profile Performance for direction requests and count successfully received quote inquiries from the existing inbox. If website analytics are approved, count direction-link clicks and confirmed form sends as separate events. Keep names, messages and other form contents out of analytics.
- **AI referrals.** Where host logs or approved analytics provide referrer data, record visits by AI source and landing page. Track observed citations separately in Bing or during repeat manual checks of the same local queries. Referrals and citations measure different actions.
