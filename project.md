# clinic-marketing — Sunshine Learning Hub

Public marketing site for Sunshine Learning Hub (Angeles City). Next.js App Router landing page. No auth. Public catalog fetched from clinic-api when configured.

## Job

Convert visitors into inquiries (call / visit). Product name + programs + location + illustrative day + CTA.

## Stack

| Piece | Choice |
| --- | --- |
| Framework | Next.js **14.2** App Router (`output: "standalone"` when self-host / Railway) |
| UI | Custom CSS (`app/globals.css`), Google fonts (Fraunces / Caveat / DM Sans) |
| Motion | GSAP + ScrollTrigger, Motion, Lenis |
| 3D | Three.js via `@react-three/fiber` + `@react-three/drei` |
| Package manager | npm |
| Deploy | **Vercel** (production / `main` only) — cutover guide [`../docs/VERCEL.md`](../docs/VERCEL.md); was Railway Dockerfile |

## Routes

| Path | `seo_intent` | Notes |
| --- | --- | --- |
| `/` | `home` | Single-page marketing composition (Hero → Programs → Place → Day → Difference → CTA) + links to all landings. ISR `revalidate` **3600s** for public catalog. |
| `/speech-therapy-angeles` | `speech` | SEO landing (Server Component). Copy in `lib/landings.js`; shared `SeoLanding` template. |
| `/occupational-therapy-angeles` | `ot` | SEO landing |
| `/sped-angeles` | `sped` | SEO landing |
| `/playschool-angeles` | `playschool` | SEO landing |
| `/therapy-clinic-angeles` | `therapy_clinic` | SEO landing (clinic / Angeles framing) |
| `/therapy-center-pampanga` | `therapy_center` | SEO landing (Pampanga discovery framing) |
| `/robots.txt` | — | `app/robots.js`: allow Googlebot + OAI-SearchBot / Claude-SearchBot / PerplexityBot; disallow GPTBot + ClaudeBot; no `Google-Extended` rule |
| `/sitemap.xml` | — | `app/sitemap.js` from `lib/routes.js` (7 URLs) |
| `/llms.txt` | — | `public/llms.txt` (short factual summary + links) |

Contract: `../.team/contracts/seo-geo-analytics.md`. Each route sets `metadata` via `lib/seo.js` `buildMetadata` (absolute canonical, OG, Twitter). JSON-LD: `LocalBusiness` sitewide (root layout), `Service` per landing; no hours / languages / ratings / reviews / email.

## SEO / NAP / analytics code map

| File | Role |
| --- | --- |
| `lib/nap.js` | Frozen NAP (phone display `0928 681 5672`, `phoneTel` `+639286815672`, address, Maps search URL). **Only source** for tel/address — do not hardcode contact strings elsewhere. |
| `lib/routes.js` | Route → `seo_intent` / `page_type`; used by sitemap + page_view |
| `lib/landings.js` | Unique landing copy (answer-first lede, sections, related links). Honest: no stats/reviews/hours |
| `lib/seo.js` | `buildMetadata`, LocalBusiness / Service JSON-LD builders |
| `lib/analytics.js` | `track(event, params)` + event dictionary (header comment); env-gated Clarity/GA4; no PII |
| `components/analytics/Analytics.jsx` | Loads Clarity / GA4 scripts when env set; `page_view` on navigation |
| `components/analytics/ScrollSections.jsx` | Home `scroll_depth_section` (section crosses viewport middle) |
| `components/TrackedLink.jsx` | Link that fires events on click (used by Nav, Hero, Programs, CTA, NAP block) |

Events wired: `page_view`, `cta_click`, `call_click`, `maps_click`, `program_filter`, `program_card_flip`, `program_inquire_click`, `scroll_depth_section`, `ask_sunshine_toggle`, `nav_click`. Landings fire at least `page_view`, `call_click`, `maps_click`, `cta_click`. Adding a route: update `lib/routes.js`, `lib/landings.js`, add `app/<slug>/page.jsx`, `public/llms.txt`.

## Env (no secrets)

| Variable | Required | Notes |
| --- | --- | --- |
| `API_ORIGIN` | No | Clinic API origin, no trailing slash (e.g. `http://localhost:3001`). Server-side only. |
| `NEXT_PUBLIC_API_ORIGIN` | No | Fallback alias if `API_ORIGIN` unset. |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | No (soft-required for research) | Microsoft Clarity project id. Script + tags load only when set. Public id, not a secret. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | GA4 `G-…` id. gtag loads only when set. Consent banner deferred (Founder) — ids stay unset until OK. |

Copy `.env.example` → `.env.local` for local runs. If unset or API empty/errors, Programs fall back to static `PROGRAMS` in `lib/data.js`.

Public paths used:

- `GET {origin}/api/v1/public/services` → Programs cards (map `name`/`description`/image; `cat` → `"Therapy"`)

Packages are **off** for this clinic (`.team/contracts/no-packages-full-pay.md`) — no `/public/packages` fetch and no packages UI.

Signed image URLs TTL is 1h — never bake into static HTML forever; fetch with `revalidate ≤ 3600`.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start        # after build; or `node server.js` from standalone output
```

## Git & deploy

- Remote: `https://github.com/santos16426/therapy-clinic-marketing.git`
- **Production only** — no separate preview/dev site (same content everywhere).
- Default branch: `main` → Vercel Production.
- Custom domain: `sunshine-learning.com` + `www`
- Set `API_ORIGIN` (or `NEXT_PUBLIC_API_ORIGIN`) in Vercel env to the public clinic-api URL when ready — **not** a secret; no tokens in marketing.
- Host setup: [`../docs/setup/01-vercel-marketing.md`](../docs/setup/01-vercel-marketing.md) · index [`../docs/setup/README.md`](../docs/setup/README.md)
- Git promote habits: [`../docs/GIT-AND-DEPLOY.md`](../docs/GIT-AND-DEPLOY.md)
- Note: `next.config.js` has `output: "standalone"` for old Railway Docker — gate/remove for Vercel (see VERCEL.md §3)

## Constraints

- No PHI; no JWT/cookies on this site
- Photo placeholders in `components/Place.jsx` — swap for real images under `public/` when ready
- **No unverified social proof:** do not ship parent testimonials, headcount, or outcome stats unless Founder-approved and real
- Day timeline in `lib/data.js` is **illustrative** (visitor-labeled); confirm live hours on inquiry — do not invent metrics or quotes to fill the gap
- Brand copy (programs, place, difference, CTA) may be aspirational; it must not impersonate reviews or measured claims
- Service rows have no `cat` yet — marketing soft-maps API programs to Therapy and softens empty category filters

## Status (2026-11-29)

- TC-SEO-3: six SEO landings, frozen NAP module, metadata/canonical/OG, JSON-LD, robots/sitemap/llms.txt, env-gated Clarity + GA4 event layer. Awaiting reviewer (TC-SEO-5).

## Status (2026-11-01)

- T4 SAMPLE honesty: removed Place counters (80+/13/9) and Voices/NOTES testimonials; Day marked illustrative; nav Parents → Visit
- PH5: Programs consume `GET /api/v1/public/services` with static `PROGRAMS` fallback; ISR 3600s
- TC-NO-PKG-PAY-4: Removed public packages fetch/UI (services-only catalog)
