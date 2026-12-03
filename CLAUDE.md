@C:\Files\Claude\claude-skills\herbertai\SKILL.md

# Herbert AI — Claude Code Context

## What this is
Herbert AI is **custom software and AI for small businesses**, built in Adelaide (descriptor decided 16 Sep 2026; replaces "automation & growth studio"). It sells one ladder: a free AI audit, the $3,500 Bottleneck Pilot (one AI employee for one job, live in 14 days), an AI operating system from $25,000, retainers from $1,000/mo. Target: owner-operated businesses with 3 to 20 staff, first in accounting, allied health, trades and real estate. Research and decisions: `product/research/markdown/herbert-ai-identity-and-website-2026-09-16*.md` in the files repo.

**Repo:** github.com/herbyxo/herbert-ai-website
**Live site:** herbert-aisolutions.com
**Deploy:** Vercel — auto-deploys `main`, preview URL for every branch

---

## ✅ Art-directed studio register — SHIPPED on `main` (live)

The full art-directed homepage rebuild is **done, merged to `main`, and live** at herbert-aisolutions.com. The site moved off the warm-trade register (white/gray-50/black CTA) onto an art-directed studio register: cream + ink + neon green, Bricolage Grotesque display + Geist, Lenis smooth scroll, scroll-storytelling chapters. The custom magnetic cursor was removed site-wide on 15 Sep 2026 at Will's request; the normal system cursor is used everywhere.

**Every page is on the charter since the hands-off pass of 22 Nov 2026** (on `preview/runs-itself` until Will reviews and merges it): inner pages are built from `src/app/components/site/kit.js` and end on `components/site/audit-close.js`, and questions are folded through `components/site/pilot-questions.js`. The May register described in this section is gone from the pages; one lab drawing still uses Bricolage.

**Rebuild under way (22 Sep 2026).** `docs/design/CHARTER.md` was rewritten around the concept "Runs itself": the site shows the running system, colour means only state, motion means only a job finishing. The live pages still render the May register described in this section until each section of the rebuild ships; build new sections to the new charter, not to this section. Ledger: `herbertai-website/docs/design/design-pass-site-2026-09.md`.

**Source of truth for any visual change — read before touching anything visual:**
1. `herbertai-website/docs/design/CHARTER.md` — locked register, palette, type system, signature interactions, anti-references
2. `herbertai-website/docs/design/PLAN.md` — original phase plan + asset list (historical; build is complete)

**Current homepage structure** (`src/app/page.js`, restructured 16 Sep 2026): `Hero → HowItWorks → Proof → IndustriesStrip → FounderNote → FinalCTA`. The rebuild on `preview/runs-itself` is settling on eight sections (CHARTER.md, "Settled: the homepage", 14 Oct 2026): Hero, How It Works, AI Employees, Industries, The Work, Products, Who Builds It, Book the Audit. The three bucket chapters (`components/chapters/*`) are retired from home and no longer imported; their capability content lives on `/services`. The one action on every organic page is the free AI audit (`/pilot#book`); `/start` is the secondary project-intake path. Shared ladder and industry content: `components/site/shared.js`. Plan and decisions: `herbertai-website/docs/restructure-2026-09/PROJECT.md`.

**Key components:**
- `components/Hero.js`: rebuilt 6 Oct 2026 on branch `preview/runs-itself` for the "Runs itself" charter: the locked manifesto in Geist beside `components/runs/HeroBoard.js`, an example office's jobs finishing (engine in `components/runs/board.js`). Since 3 Dec 2026 the hero plays the product demo video (`components/site/DemoVideo.js`, files in `public/video/`) where the board was; `HeroBoard.js` is no longer imported. Until that branch merges, `main` still has the May hero (green-flood wipe, Bricolage).
- `components/motion/`: `LenisProvider`, `RevealOnScroll`
- `components/chapters/` — `GrowChapter` (barber "Forge Barber"), `AutomateChapter`, `BuildChapter` (pilates "Studio Twenty")
- Hero display floor is `clamp(60px, 14vw, 280px)` — tuned for iPhone-X-and-up (375px+).

**Locked hero copy** (don't rewrite without explicit ask):
```
Less admin.
More money.        ← green flood / accent
Built to run itself.
```
Sub-line (changed 16 Sep 2026): *"Custom software and AI for small businesses, built in Adelaide."*

**The "Legacy conventions" section below describes the OLD warm-trade register that was replaced.** Do not follow it. CHARTER.md supersedes everything below.

---

## Tech Stack
- **Framework:** Next.js 14+ App Router (plain JS, no TypeScript)
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` in globals.css) — utility classes only, no CSS modules
- **Deploy:** Vercel
- **Voice agent:** Retell AI / Vapi → n8n → AroFlo → Twilio SMS
- **Automation:** n8n workflows

---

## Project Structure

The app lives in `herbertai-website/` (repo root is a wrapper). Routes are ground truth — enumerate with `find src/app -name page.js` rather than trusting any list written here. When adding or retiring a route, update all of: page metadata + `alternates.canonical`, `src/app/seo-routes.json` (the sitemap's route list), `public/llms.txt`, `Header.js` nav, and a `next.config.mjs` redirect if retiring a URL.

**Search and AI search (AEO plan, `herbertai-website/docs/aeo/PLAN.md`, 20 Oct 2026).** Structured data lives in one module, `src/app/components/site/schema.js`: the business, Will and the website are defined once in the layout's graph and pages point at them by `@id` (breadcrumbs, `service()`, profile). The ladder's prices are in it too and must match `/pricing`. When a page changes, run `npm run seo:dates` and commit `src/app/seo-dates.json` so the sitemap's lastmod is true. After a deploy to main reaches production, run `npm run seo:ping` (IndexNow, read by Bing and so by ChatGPT search and Copilot).

**Conventions:** plain JS server components by default, Tailwind v4 utilities only, no CSS modules, no styled-components, no TypeScript, no new colours outside CHARTER.md tokens.

---

## Git Workflow
- Always branch: `git checkout -b preview/<description>`
- Show diff before committing
- Push preview branch → Vercel generates preview URL → wait for approval → merge to main
- Commit messages: imperative, lowercase, specific (`add pricing page hero section`)
- Never commit .env files or secrets

---

## Business Context (for content/copy decisions)
- **Positioning:** custom software and AI for small businesses; the ladder (AI audit, AI employee, AI operating system, retainer) is the sales layer, not the identity. Grow / Automate / Build are gone with `/services` (cut 22 Nov 2026); the home page's AI Employees and Operating Systems sections show what gets built. "AI automation agency" is never used. Voice agents are one AI employee among several.
- **Pricing story (changed 16 Sep 2026):** the four rungs are priced on `/pricing`: audit free, pilot $3,500 fixed, builds from $25,000 scoped after the audit, retainers from $1,000/mo, with the line that the client is told if the saving would not cover the price. Never name specific clients in site copy; describe the class of work. Savings are ranges from the client's own figures, never invented.
- **ICP:** owner-operated businesses with 3 to 20 staff in five industries (13 Oct 2026): Health (allied health clinics), Property (property managers, real estate), Trades (trades with an office), Hospitality (venues), Finance (accountants and bookkeepers; brokers only once the Smith agreement allows). There are no industry pages: `/industries` and its four pages were cut on 22 Nov 2026 and the five planned ones dropped, since the home page's Operating Systems section has a screen per industry. /demo/* links stay as they are.

---

## Current Pages
Enumerate from `src/app/**/page.js`. Since the cut of 22 Nov 2026 (Will: "Yes, cut as listed"; `herbertai-website/docs/design/site-tidy-2026-11-22.md`, on `preview/runs-itself` until it is merged) the site is: `/`, `/pilot` (how it works, the audit form) with `/pilot/sample-audit` and `/pilot/thanks`, `/pricing`, `/about`, `/faq`, `/privacy`, and `/demo/[industry]` (noindex, personalised by `?for=`, the page every cold email links to). The header is How it works, Pricing, About. `/lab` is the rebuild's design lab and goes when the rebuild ships. `/demo` (3 Dec 2026, on `preview/demo-video` until merged) is the product demo video on a page of its own, the link that goes in emails and messages: noindex, not in the sitemap or the header, and it keeps the header and footer since they only hide under `/demo/`. The home page's hero plays the same video in place of the example board (`components/site/DemoVideo.js`). Retired, each with a redirect in `next.config.mjs`: `/services`, `/industries` and `/industries/[slug]`, `/work` and its two example pages, `/ai-receptionist`, `/web-design-adelaide`, `/google-ads-adelaide`, the three `/lp/*` paid landing pages and `/start/thanks` go to `/`; `/start` and `/contact` go to `/pilot#book`; `/automation-adelaide` (16 Sep 2026) goes to `/pilot`. The redirects name exact paths because `public/work` holds images served under `/work/`. Keep `seo-routes.json` and `llms.txt` in sync with the organic set.

**Paid landing pages: none.** The three `/lp/*` pages, their `LandingPage` component and the `MockupLeadForm` went in the same cut, with the Google Ads they served paused since September 2026. Restarting ads means rebuilding a landing page; the direct-response rule it would follow is still design-taste `registers/marketing-landing-page.md`, and the old pages are in git before 22 Nov 2026. The Google Ads tag stays in `layout.js` because `/pilot/thanks` fires the conversion.
