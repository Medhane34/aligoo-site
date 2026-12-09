# Web Care Service — Page Plan (for approval)

Route: `/en/services/web-care` and `/am/services/web-care`
Status: draft for approval. No code written yet.

## Page sections, in order

1. Hero — "Your website, cared for."
2. Trust strip — proof numbers.
3. The problem — "A website is not a one-time project."
4. What we take care of — 5 care pillars.
5. Pricing — 3 plan cards + full comparison table.
6. Rules that protect you — plain-language limits.
7. Add-ons.
8. First 30 days — onboarding timeline.
9. "The 3 AM test" — what happens when your site breaks at night.
10. Site Health Check — interactive 6-question score.
11. Who this is for / not for.
12. DIY vs Care — time cost table.
13. Who touches your site.
14. Guarantee.
15. FAQ.
16. Final CTA.

## Pricing (proposed, needs approval)

| Plan | Monthly (ETB) | Annual (ETB) | Promise |
|---|---|---|---|
| Essential Care | 3,500 | 35,000 | Keep your website online and protected. |
| Professional Care | 7,500 | 75,000 | Keep your website healthy and maintained. |
| Premium Care | 15,000 | 150,000 | Let Aligoo take care of your website. |

Annual = 10 months paid, 12 months of care. One-time onboarding: 2,500 ETB, waived on annual.

## Animation plan

- Framer Motion only. Animate transform and opacity only.
- Respect `prefers-reduced-motion`. No scroll hijack.
- Hero text is static for LCP. Health card animates after load.
- Plan cards reveal on scroll, staggered 60 ms.
- Comparison table rows fade in groups of 5.
- 3 AM story: pinned timeline with step dots, one step per scroll stop.
- Health check: progress bar and score count-up, runs once.

## Multilingual plan

- Sub-path routing: `/en/...`, `/am/...`.
- Sanity fields: `*_en`, `*_am` for every string.
- No hardcoded copy. One content file per page.
- Amharic uses Noto Sans Ethiopic (already loaded).
- Numbers stay Latin. Currency shown as ETB.
- Native Amharic review before publish.
- Metadata, hreflang and JSON-LD `Service` + `Offer` for both languages.
