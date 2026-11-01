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

| Path | Notes |
| --- | --- |
| `/` | Single-page marketing composition (Hero → Programs → Place → Day → Difference → CTA). ISR `revalidate` **3600s** for public catalog. |

## Env (no secrets)

| Variable | Required | Notes |
| --- | --- | --- |
| `API_ORIGIN` | No | Clinic API origin, no trailing slash (e.g. `http://localhost:3001`). Server-side only. |
| `NEXT_PUBLIC_API_ORIGIN` | No | Fallback alias if `API_ORIGIN` unset. |

Copy `.env.example` → `.env.local` for local runs. If unset or API empty/errors, Programs fall back to static `PROGRAMS` in `lib/data.js`.

Public paths used:

- `GET {origin}/api/v1/public/services` → Programs cards (map `name`/`description`/image; `cat` → `"Therapy"`)
- `GET {origin}/api/v1/public/packages` → optional Packages block when non-empty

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

## Status (2026-11-01)

- T4 SAMPLE honesty: removed Place counters (80+/13/9) and Voices/NOTES testimonials; Day marked illustrative; nav Parents → Visit
- PH5: Programs consume `GET /api/v1/public/services` (+ optional packages) with static `PROGRAMS` fallback; ISR 3600s
