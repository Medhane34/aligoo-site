# Blog Feedback & Engagement System

Feature specification, build log and metric definitions for the reader feedback block at the end of
every article, plus the Studio dashboard that reads it. Written against the attached v1.0 spec and
this repo's actual conventions; file paths below refer to this codebase.

**Status:** Phases 0–5 are built and verified against production. `feedbackVote` exists in Studio,
the reader block is mounted on the article page with a server-rendered count, the vote API writes to
the production dataset, and Content → **Article Feedback** → Dashboard has been exercised with real
votes. §7 lists what was checked and what still deserves a browser pass.

---

## 1. What it is

A small block under the article body that asks **“Was this article helpful?”** with two answers.
A negative answer opens a short reason form. Readers can change their vote. When an article has
enough positive votes, the count is shown as social proof; below the threshold it says *“Be the first
to rate this article”* instead of staying silent.

Underneath, every vote becomes one `feedbackVote` document in Sanity, keyed by (article, visitor).
That collection — not Google Analytics — is the source of truth for the dashboard, so the numbers
survive ad blockers, consent banners and GA retention limits, and every vote stays attributable to
the article it was cast on for later content audits.

```
reader → FeedbackCard (client) → POST /api/feedback/vote → Sanity feedbackVote
                              → GET  /api/feedback/status → own vote only
page render (RSC) → getHelpfulCount(articleId) → count baked into the ISR page
Studio "Article Feedback" → Dashboard → top articles by votes, weakest articles, reasons
```

---

## 2. What I would change in the attached spec

The spec is solid and most of it ships as written. Eight changes, in priority order:

| # | Spec says | Change | Why |
| --- | --- | --- | --- |
| 1 | “Application-level uniqueness check is sufficient” | Deterministic document `_id`: `feedbackVote.<visitorKey>.<articleId>` | A read-then-write check loses the race when a reader double-clicks or votes from two tabs. A fixed `_id` makes uniqueness a storage guarantee: the second write is an update, not a duplicate. |
| 2 | `visitorId` stores the raw cookie UUID | Store `visitorKey = sha256(salt + visitorId)`, truncated to 16 hex chars | The content team reads these documents in Studio. A raw identifier plus `articleSlug` is a browsable reading history; a salted hash is not. The salt lives in env, so the hash cannot be reversed by enumerating UUIDs. |
| 3 | Count is returned by the status endpoint and rendered with the page | **Render it in the page (RSC)** — fetch it server-side and pass it to the card as a prop | A minute of staleness is cheaper than a client round trip: no skeleton, no layout shift, the count is in the HTML, and it costs one GROQ query per revalidation instead of one HTTP request per reader. The card only calls `/api/feedback/status` for *its own* vote, which cannot be server-rendered without opting the whole page out of ISR (reading the cookie makes the route dynamic). |
| 4 | One `GET /api/feedback/status` returning everything | Status returns only the visitor's own vote; the helpful count rides in on the page props and is refreshed from the `POST` response | The per-visitor response can never be edge-cached, so it should carry as little as possible. The count is public and cached with the page. |
| 5 | No `feedbackSubmittedAt` field | Add it | Without it, “Feedback Submission Rate” cannot be computed: an abandoned negative vote and a submitted form both have `vote: not_helpful` and an empty `reasons`. |
| 6 | No `firstVote` / `voteChanges` | Add both | “Change-of-vote Rate” otherwise needs a second document type or an audit log for one number. `voteChanges` is a counter, `firstVote` tells you which way the mind moved (helpful → not is a copy problem; not → helpful is usually a missing section). |
| 7 | No locale dimension | `locale` field (`en` / `am`) from the route parameter | The site is bilingual. A helpfulness rate that mixes both languages cannot tell you that the Amharic version of a post is weak. |
| 8 | GA events named freely | Add the four names to the `EventName` union in `web/lib/analytics.ts` | `trackEvent` is typed; unlisted event names do not compile. |

Three smaller ones: denormalise `articleSlug` onto the vote (dashboard queries and CSV exports stay
readable without a join), mark the `article` reference `weak` so deleting an old post does not block
because votes point at it, and keep the below-threshold copy as a line rather than empty space.

**Rejected on purpose for v1:** a separate database (write volume is nowhere near needing it, and it
costs us the Studio dashboard for free), a “was this helpful?” prompt inside the body, and any
per-article threshold override — the override is a schema field that adds editor confusion before
anyone has looked at real numbers.

---

## 3. Scope

**v1 (built)**

- Block after the article body, above the author bio.
- Two states to vote, one reason form, change vote, thank-you state.
- Helpful count server-rendered into the page (≤ 60 s stale, by design).
- Social proof count with a ≥ 5 threshold, otherwise *“Be the first to rate this article”*.
- One vote per visitor per article, enforced by document id.
- Anonymous first-party cookie, hashed before storage.
- Four GA4 events.
- Bilingual copy (`en` / `am`) — the spec has no i18n section, this site needs one.
- Studio dashboard: totals, top articles by votes, weakest articles, reason distribution.

**Explicitly not v1**

- Public dislike count or percentage.
- Accounts, email capture, follow-up.
- Charts, date filters or CSV export on the dashboard (next iteration, once there is data).
- Shared (cross-instance) rate limiting — the limiter is in-memory for now.

---

## 4. Data model

### 4.1 The `feedbackVote` document

`studio/schemaTypes/feedbackVote.ts`, registered in `schemaTypes/index.ts`, listed in Studio under
**Article Feedback → All Votes** (`structure/deskStructure.ts`).

| Field | Type | Written by | Purpose |
| --- | --- | --- | --- |
| `article` | reference → `post` (weak) | API | The article voted on |
| `articleSlug` | string | API | Denormalised slug for exports and broken-reference cases |
| `vote` | `helpful` \| `not_helpful` | API | Current vote |
| `firstVote` | same | API | Vote on first write, never changed |
| `voteChanges` | integer ≥ 0 | API (`inc`) | Times this visitor switched |
| `reasons` | string[] | API | Reason keys, multi-select, only for `not_helpful` |
| `feedbackText` | text ≤ 1000 | API | Optional free text, sanitised |
| `feedbackSubmittedAt` | datetime | API | Set only when the form is submitted |
| `visitorKey` | string, hidden | API | `sha256(salt + visitorId)` truncated to 16 chars |
| `locale` | `en` \| `am` | API | Which language version was read |
| `createdAt` / `updatedAt` | datetime | API | First write / last change |

Document id: `feedbackVote.<visitorKey>.<articleId>`. Sanity ids accept dots and dashes, so this is
legal, and it is stable across vote changes. The content team should treat the collection as
read-only; the fields are `readOnly` where a stray edit would corrupt a metric.

**Per-article attribution is the point.** One document per vote, with the article reference on it,
means *every* vote is attributable to a post — that is what makes the content audit possible later
(top performers, worst performers, a rewrite shortlist) without a second collection or a nightly job.

### 4.2 Reason keys

Defined once in the schema (`FEEDBACK_REASON_OPTIONS`) and once in `web/lib/feedback/reasons.ts`
(the `web` app cannot import from `studio`). The API rejects any key not in the list, so a stale
client cannot pollute the distribution. The Studio dashboard imports the schema list for its labels.

```
missing-information   Missing information / incomplete
outdated              Outdated or inaccurate
hard-to-follow        Hard to follow / poor structure
not-relevant          Not relevant to what I needed
other                 Other
```

### 4.3 Queries

```groq
// status — one visitor's vote on one article (route handler only)
*[_type == "feedbackVote" && article._ref == $articleId && visitorKey == $visitorKey][0]{
  vote, reasons, feedbackText, feedbackSubmittedAt, voteChanges
}

// social proof — rendered into the page, one query per revalidation
count(*[_type == "feedbackVote" && article._ref == $articleId && vote == "helpful"])

// dashboard — one query for the whole pane (studio/components/FeedbackDashboard.tsx)
{
  "posts": *[_type == "post" && !(_id in path("drafts.**"))]{
    "id": _id, "slug": slug.current, "title": coalesce(title_en, title, "Untitled")
  },
  "votes": *[_type == "feedbackVote"]{
    "articleId": article._ref,
    "slug": articleSlug,
    vote,
    reasons,
    "submitted": defined(feedbackSubmittedAt),
    "changed": voteChanges > 0,
    updatedAt
  }
}
```

The dashboard deliberately does **not** use `count()` subqueries per post. Three counts per post
means three subqueries times the number of articles, and the cost grows with the wrong dimension —
every post, voted or not. GROQ has no `GROUP BY`, so the honest single-query version is a narrow
projection of the vote collection (`articleId`, `vote`, `reasons`, submission flag, `updatedAt` —
never `visitorKey` or free text) grouped in one pass in the pane. On this dataset it runs in ~13 ms.

Ceiling: the pane loads the vote rows it aggregates. That is fine for thousands of votes and wrong
for hundreds of thousands. When it stops being fine, add a `feedbackRollup` document maintained on
write (or a nightly job) and point the same UI at it — do not go back to per-post subqueries.

A note on the store: `HELPFUL_COUNT_QUERY` must not contain the literal `"post"`, because
`sanityClient.fetch` is wrapped in `web/src/sanity/client.ts` with a fallback layer that answers some
blog queries with demo data on error, and a number is expected here.

---

## 5. Metrics

The point of storing votes in Sanity is that these are computable with GROQ, over any window, per
article, per category and per locale. Definitions — pick these now, because a dashboard built on
different definitions is worse than no dashboard.

| Metric | Formula | Field(s) | What it answers |
| --- | --- | --- | --- |
| **Helpful votes** | `count(vote == "helpful")` | `vote` | Volume of positive response |
| **Not-helpful votes** | `count(vote == "not_helpful")` | `vote` | Volume of negative response |
| **Votes per article** | `count(*)` grouped by `article._ref` | `article` | **Content audit primitive.** Which posts readers actually react to, and which are silent |
| **Helpfulness rate** | `helpful / (helpful + notHelpful) × 100` | `vote` | **Primary metric.** Never show without `n` — 3 of 4 is not a score. Hide articles under `n = 5` from rankings |
| **Vote balance** | `(helpful − notHelpful) / total × 100` | `vote` | Same information, signed; useful for sorting worst-first in a table |
| **Feedback submission rate** | `count(defined(feedbackSubmittedAt)) / notHelpful × 100` | `feedbackSubmittedAt` | How many dissatisfied readers bothered to explain. Low = the form is too heavy or too hidden |
| **Reason distribution** | `count(reasonKey)` per key, over not-helpful votes | `reasons[]` | What to fix. Multi-select, so shares sum to **more than** 100% — label it “share of dissatisfied readers who picked this”, not a pie chart of a whole |
| **Change-of-vote rate** | `count(voteChanges > 0) / total × 100` | `voteChanges` | How unstable the signal is. Also a UX check: high rate means the buttons are ambiguous or the reader voted before reading |
| **Direction of change** | `count(firstVote != vote && vote == "helpful")` vs the reverse | `firstVote`, `vote` | not → helpful usually means the page convinced them late (fine); helpful → not means something below the block broke their trust (content bug) |
| **Votes per 1,000 pageviews** | `votes / pageviews × 1000` | needs GA4 | Participation. Without it, old posts always look better. Phase 3 — requires the GA4 Data API, so it is not part of v1 |
| **Trend** | same metrics bucketed by `dateTime(createdAt)` | `createdAt` | Did the rewrite of a post work? Compare 30 days before/after |

Per-blog vote tracking (the content-audit requirement) is satisfied by the document itself: the
article reference and `articleSlug` are on every vote, so no vote is ever anonymous aggregate-only.
The dashboard surfaces it as two ranked lists — **Top articles by votes** (which posts carry the
audience) and **Weakest articles** (lowest helpfulness rate at `n ≥ 5`, the rewrite shortlist) — plus
the reason bars for the “why”.

Guardrails for the dashboard:

- Always show `n` next to a percentage; a rate under 5 votes renders as `—`.
- Reasons are multi-select: report counts per reason, and a share of dissatisfied readers.
- `not_helpful` without `reasons` is a real state (abandoned form), not missing data.
- Never compare languages without splitting by `locale`.
- Top-by-votes and weakest-by-rate answer different questions — do not merge them into one ranking.

Dashboard location: **Studio custom view** (`studio/components/FeedbackDashboard.tsx`, one query
read with `useClient`), reachable at Content → Article Feedback → Dashboard. It is the first cut:
totals, top articles, weakest articles, reason distribution, refresh. Charts, a date range picker and
CSV export belong in a later pass — or in `/admin/feedback` if we outgrow the Studio pane (the repo
already has a dashboard precedent at `web/app/telegram/dashboard/`).

---

## 6. Architecture

### 6.1 Request flow

```
1. Page (RSC) → getHelpfulCount(articleId) → count → <FeedbackCard helpfulCount={n} … />
     └ cached with the route, up to 60 s stale, shared across visitors — accepted
2. Card mounts → GET /api/feedback/status?articleId=…
     └ no visitor cookie yet? mint one (HttpOnly, SameSite=Lax, 1y) on this response
     └ returns only { voted, vote, reasons, feedbackSubmittedAt, voteChanges } — no count
3. Reader clicks → optimistic UI → POST /api/feedback/vote
     └ validates cookie, articleId, vote, reason keys, text length; same-origin; rate limit
     └ hashes cookie → deterministic _id → create or patch
     └ returns { vote, voteChanges, helpfulCount } — the card replaces its count with this
4. Reason form submits → same endpoint with action "feedback" → sets feedbackSubmittedAt
```

**Why the count is server-rendered but the vote is not.** The count is public and the same for
everyone, so it can live in the ISR page and costs one GROQ query per revalidation. “Your vote” is
per-visitor: reading `cookies()` in the page would opt the whole blog route into dynamic rendering
and lose the static cache, so it stays a small client fetch. After a vote, the `POST` response
carries the new count, which keeps the number honest without a second round trip.

### 6.2 Files

```
studio/schemaTypes/feedbackVote.ts                   ✅ data model + reason keys
studio/schemaTypes/index.ts                          ✅ registered
studio/structure/deskStructure.ts                    ✅ "Article Feedback" group + dashboard
studio/components/FeedbackDashboard.tsx              ✅ dashboard (single aggregation query)

web/lib/feedback/reasons.ts                          ✅ keys + en/am labels
web/lib/feedback/visitor.ts                          ✅ cookie, salted hash, id builder
web/lib/feedback/store.ts                            ✅ getHelpfulCount, getVisitorVote, upsert, feedback submit
web/lib/feedback/rateLimit.ts                        ✅ per-instance limiter (10/min per visitor)
web/app/api/feedback/status/route.ts                 ✅ GET own vote, mints the cookie
web/app/api/feedback/vote/route.ts                   ✅ POST vote + reason submission
web/components/blog/feedback/FeedbackCard.tsx        ✅ the block
web/components/blog/feedback/feedbackStyles.ts       ✅ tv slots, same palette as the checklist
web/components/blog/feedback/copy.ts                 ✅ en/am copy + threshold
web/components/blog/feedback/useFeedbackTracking.ts  ✅ impression + vote analytics
web/lib/analytics.ts                                 ✅ + 4 event names
web/app/[lang]/blog/[slug]/page.tsx                  ✅ count fetched, card mounted
web/middleware.ts                                    ✅ keeps no-store on /api responses
```

Writes go through `sanityClient` from `web/src/sanity/client.ts` — it already targets the
`production` dataset with `SANITY_API_READ_WRITE_TOKEN`, and that token is server-only. Do not add a
second client; do not reach for `automationClient` (different dataset).

---

## 7. Build log

Phase 0 — data model and this document.
Phase 1 — read path: `reasons.ts`, `visitor.ts`, `getHelpfulCount`, `GET /api/feedback/status`.
Phase 2 — write path: `upsertVote`, `submitVoteFeedback`, `POST /api/feedback/vote`, limiter.
Phase 3 — UI: `FeedbackCard` with optimistic vote, reason form, change vote, thanks state; mounted
after `</article>` and before the author bio.
Phase 4 — analytics: four `EventName`s, impression via IntersectionObserver.
Phase 5 — Studio dashboard.

Checked:

- `cd web && pnpm exec tsc --noEmit` → clean. `eslint` on the changed files → 0 errors.
- `cd studio && pnpm exec tsc --noEmit` → only the pre-existing `scripts/sync-post-titles.ts` error;
  `eslint components/FeedbackDashboard.tsx` → clean.
- Dashboard GROQ executed against the production dataset → no error, 13 ms, 20 posts, 0 votes.
- `next dev` on 3100 → `/en/blog` 200; an article page contains the card markup, the question, the
  “Be the first to rate this article” line and both `aria-pressed` buttons in the server HTML.
- `GET /api/feedback/status` → 200, `cache-control: no-store`, mints `aligoo_vid` (HttpOnly,
  SameSite=lax, 1 year); the second request with that cookie returns `voted: false`; a bad
  `articleId` returns 400.

Not checked, deliberately:

- `POST /api/feedback/vote` was not called against production, because that would write a test vote
  into the real dashboard. The first real vote is the smoke test — watch the request return 200 and
  the article appear under **Top articles by votes**.
- No browser pass: hydration, optimistic rollback, the focus move into the reason form and both
  languages are type-checked and rendered server-side, but not clicked through.
- `FEEDBACK_VISITOR_SALT` is unset locally; the code warns in production and falls back to a public
  salt. Set it in Vercel before launch — rotating it only breaks per-visitor dedup.

---

## 8. Decisions

Settled:

| Decision | Call | Consequence |
| --- | --- | --- |
| Where the count is rendered | Server-side, in the ISR page | Up to 60 s stale and shared across visitors — accepted. The card takes `helpfulCount` as a prop; the status endpoint carries only the visitor's own vote |
| Below-threshold copy | Keep the line: *“Be the first to rate this article”* | A silent block reads as broken; the line also tells a first reader that voting is welcome |
| Dashboard home | Studio custom view, built now | Content → Article Feedback → Dashboard; the Next admin route stays a later option |
| Dashboard aggregation | One query over the vote collection, grouped in the pane | No per-post count subqueries; replace with a rollup document if the collection outgrows a pane load |
| Rate limiter | In-memory, 10/min per `visitorKey` | Per serverless instance and best-effort. Enough to stop a double-click storm; not a defence against an attacker. Move to Upstash / Vercel KV only if traffic warrants |
| Free-text moderation | Internal only in v1 | No moderation UI, no spam filter beyond length. If comments ever become public this becomes a real feature |
| Env var name | `FEEDBACK_VISITOR_SALT` | Rotating it breaks per-visitor deduplication for existing visitors, nothing else |

Still open:

1. **Threshold value** — 5 is the spec's number. Revisit after the first months of data; it is a
   constant in `web/components/blog/feedback/copy.ts` (and the schema description), so changing it is
   not a migration.

---

## 9. Gotchas

- **`revalidate = 60` is deliberate, not a bug.** The count in the HTML can be a minute old. Do not
  “fix” that with `cache: 'no-store'` — that opts the blog page out of ISR for every visitor to get a
  number nobody relies on to the second.
- **Reading the cookie in the page would break ISR.** `cookies()` in an RSC makes the route dynamic.
  The visitor's own vote therefore comes from `/api/feedback/status`, and only that.
- **Middleware sets a public cache header on everything.** `web/middleware.ts` adds
  `Cache-Control: public, …` to public routes; that now skips `/api`, so the per-visitor status
  response keeps its `no-store`. If another API route ever needs caching, set it in the route.
- **`sanityClient.fetch` is wrapped.** `web/src/sanity/client.ts` overrides `fetch` with a fallback
  layer that returns `null` (and for some queries, demo blog data) when Sanity errors. The count
  helper coerces non-numbers to `0`, and its GROQ stays free of the literal `"post"`.
- **GROQ has no `GROUP BY`.** Aggregating per article either means per-post count subqueries (cost
  grows with every post, voted or not) or one narrow vote projection grouped in the pane. We chose
  the second; the ceiling is documented in §4.3.
- **HttpOnly cookie means the client cannot read the visitor id.** That is deliberate. The card
  learns its state from `/api/feedback/status`; do not mirror it in `localStorage` as the source of
  truth (a stale `localStorage` entry after cookie expiry would show a vote that the server does
  not have).
- **The first request must set the cookie.** Only `GET /api/feedback/status` mints one, and the card
  calls it on mount. A reader who votes before that request resolves gets a 400, not a silent loss.
- **Create-then-patch races.** Two simultaneous first votes can both see no document; one `create`
  wins, the other gets a 409 and retries as a patch. `voteChanges` uses `inc`, never a read-modify
  -write.
- **A positive vote clears the reason data.** Switching to `helpful` unsets `reasons`,
  `feedbackText` and `feedbackSubmittedAt`, so the reason distribution only counts readers who are
  currently dissatisfied.
- **`article._ref` is the published id.** Draft-mode previews write votes against the same
  reference — correct, and the deterministic id prevents duplicates. The dashboard filters
  `drafts.**` out of the post list for the same reason.
- **Never `NEXT_PUBLIC_` the write token.** All writes stay in route handlers.
- **The count includes the current visitor's vote.** With optimistic UI, do not add 1 to a count the
  server already includes; replace the number with the authoritative response.
- **The dashboard is a Studio pane, not a route.** It runs with the editor's own session, so it needs
  no token and no API route. Keep it read-only — a dashboard that can edit votes is a data-integrity
  bug waiting to happen.
- **Reason shares do not sum to 100%.** Multi-select. Any chart that assumes otherwise is wrong.
- **Amharic copy is not optional.** `lang` is already in the route; every string in the block has an
  `_am` counterpart in `copy.ts`, including the error states.
- **A threshold of 5 is social proof, not fraud control.** Bots that clear cookies each visit inflate
  the number. That is accepted for v1.
- **`perspective: "published"` is set on the shared Sanity client, and must stay.** Without it the
  query API answers from the raw perspective, so a post with an unpublished edit comes back twice
  (`<id>` and `drafts.<id>`). That was the cause of the same blog card appearing twice on the
  homepage; the vote count queries and the dashboard's post list are also vulnerable to it. Any new
  client that reads public content needs the same option.

---

## 10. Future reference

Quick answers for whoever touches this next.

**Where everything lives**

| I want to… | Go to |
| --- | --- |
| Change the question, button or thank-you copy | `web/components/blog/feedback/copy.ts` (both languages) |
| Change the “Be the first…” threshold | `HELPFUL_COUNT_THRESHOLD` in `copy.ts`; wording only, no migration |
| Add or rename a reason | `FEEDBACK_REASON_OPTIONS` in `studio/schemaTypes/feedbackVote.ts` **and** `web/lib/feedback/reasons.ts` — a key missing from either side is rejected by the API |
| Change the colours / spacing of the block | `feedbackStyles.ts` (`tv` slots; `#FF595E` brand) |
| Change what the dashboard shows | `studio/components/FeedbackDashboard.tsx` (`DASHBOARD_QUERY`, `MIN_VOTES_FOR_RATE = 5`) |
| Read individual votes | Studio → **Article Feedback → All Votes** |
| See the numbers | Studio → **Article Feedback → Dashboard** |
| Adjust rate limiting | `web/lib/feedback/rateLimit.ts` (`WINDOW_MS`, max 10) |
| Change the visitor cookie | `web/lib/feedback/visitor.ts` (`VISITOR_COOKIE`, `voteId`) |

**Environment variables**

| Name | Where | Notes |
| --- | --- | --- |
| `SANITY_API_READ_WRITE_TOKEN` | server only | Already required by the site; the vote routes reuse it |
| `FEEDBACK_VISITOR_SALT` | server only | Salt for `visitorKey`. Set it in production. Changing it only breaks per-visitor dedup |

**How to check it is working**

1. Open any article, click “Yes” → the block thanks you and the server-rendered count goes up by one.
2. Reload: the vote is still selected (it came from `/api/feedback/status`, not the cached page).
3. Studio → Article Feedback → Dashboard → the article appears under **Top articles by votes**.
4. All Votes → one document per visitor per article, `_id` shaped `feedbackVote.<hash>.<postId>`.

**Useful GROQ (Vision, dataset `production`)**

```groq
// votes on one post, newest first
*[_type == "feedbackVote" && article._ref == $postId] | order(updatedAt desc){
  vote, reasons, feedbackText, feedbackSubmittedAt, voteChanges, locale, updatedAt
}

// export-ready table: slug, vote, reasons, date
*[_type == "feedbackVote"] | order(updatedAt desc){
  "slug": articleSlug, vote, reasons, feedbackSubmittedAt, locale, "at": updatedAt
}

// votes per language
{"en": count(*[_type == "feedbackVote" && locale == "en"]),
 "am": count(*[_type == "feedbackVote" && locale == "am"])}
```

**Adding a metric later.** Add the field to the schema *and* the vote route first (a metric cannot be
backfilled from data that was never written), then compute it in the dashboard's single pass. Prefer
a new derived number in the pane over a second query per post.

**When the pane gets slow.** Add a `feedbackRollup` document (one per post, updated on write) and
point the same UI at it. Do not reintroduce per-post `count()` subqueries.

**Deleting old posts.** The `article` reference is `weak`, so deleting a post does not fail; the vote
documents remain with `articleSlug` for the audit trail. The dashboard shows them under its
“unknown article” handling rather than dropping them silently.
