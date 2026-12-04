# Design pass: the organic site (herbert-aisolutions.com)

Started 16 Sep 2026, after M1 of docs/restructure-2026-09/PROJECT.md put the
ladder structure and copy on preview/ladder-restructure. Track: EXPRESSIVE
(marketing site; the charter's art-directed studio register). Will, 16 Sep:
"i dont like the pages in terms of colour and structure", "on the home page
its too wordy". The wordiness was cut the same day (fb6801e); colour and
structure are this pass.

Order, per design-taste: whole-site decisions first (palette, typeface,
density), then home section by section with three options each, then /pilot
and /pricing, then /work, /industries/*, /about. Nothing is built before Will
picks. No marketing-site register exists in design-taste yet; it gets written
from this pass's decisions at capture.

## Roadmap (the design pass roadmap, design-taste loop/roadmap.md)

Added 17 Oct 2026 (Will: "lets have a segmented phased approach/roadmap when
doing a design pass of a build"). The state of this pass at a glance; the
entries below it are the history. `[ ]` not started, `[~]` under way, `[x]`
done. Updated in the same commit as the work.

| Phase | State | Where it stands |
|---|---|---|
| 0. Charter | [x] | `CHARTER.md`, rewritten 22 Sep 2026 around "Runs itself" |
| 1. Concept | [x] | "Runs itself" picked over "Now hiring", 22 Sep 2026 |
| 2. Skeleton | [x] | Settled 14 Oct 2026; seven sections from 15 Oct (The Work folded into Operating Systems) |
| 3. Sections | [x] | All seven sections picked, built and detailed; Book the Audit done 20 Oct 2026 |
| 4. Whole page | [x] | Signed off 20 Oct 2026: Founder at the bottom, the footer on the charter, the hero board holds its height, OS and Products fill the screen |
| 5. Phones | [x] | Signed off 20 Oct 2026: every homepage section works as a phone design |
| 6. Words and claims | [x] | Homepage claims list cleared 20 Oct 2026; the cold read of every page built 30 Oct 2026 (Will: "All 69"), the charter’s wording test now a cold read (rules 1, 8, 9) |
| 7. Other pages | [~] | 4 Dec 2026: Will's own pass of the header, the questions, /pricing and /about under way (entry at the end). Before that: every page is on the charter on `preview/runs-itself` (hands-off pass, 22 Nov 2026): /pilot's whole-page, phone and words passes, then /faq, /pricing, /about, /pilot/sample-audit, /pilot/thanks and /privacy rebuilt from shared parts. Picked by Claude under Will's word, not by him; it waits on his review of the eight sheets (`design-pass-site-2026-11-22-review-*.png`) and his word to merge |
| 8. Walkthrough and ship | [ ] | preview/runs-itself merged to main on 30 Oct 2026 at Will’s word ("Merge"), mid phase 7, to ship the tone pass; the lab is live on production, noindex and unlinked, and is removed at this phase |

Phase 3, section by section (facts, options, pick, build, details):

| Section | Facts | Options | Pick | Build | Details | Where it stands |
|---|---|---|---|---|---|---|
| 1. Hero | n/a | [x] | [x] | [x] | [x] | Spacing and header details, 10 Oct |
| 2. How It Works | n/a | [x] | [x] | [x] | [x] | Five details, 11 and 12 Oct |
| 3. AI Employees | [x] | [x] | [x] | [x] | [x] | Five details and the avatar motion, 16 Oct |
| 4. Operating Systems | [x] | [x] | [x] | [x] | [x] | Value model 15 Oct; details 16 and 17 Oct; phone version on phones |
| 5. Products | [x] | [x] | [x] | [x] | [x] | Six details, 19 Oct 2026: Will’s line, his story as the facts, the full-product dashboard, In development in place of the note and link, the full-product phone version |
| 6. Who Builds It | [x] | [x] | [x] | [x] | [x] | Three details, 19 Oct 2026: said flat under Founder, no photo; the link to About and the phone layout kept |
| 7. Book the Audit | [x] | [x] | [x] | [x] | [x] | Four details, 20 Oct 2026: Will’s heading, one line for the facts, the hero’s button words and no small print, the phone kept |

## [~] M4.1 Whole-site decisions (options shown 16 Sep 2026)

### Scout

Seven references, hero at 1440 wide, captured with Playwright on 16 Sep 2026.
Sheet: `design-pass-site-2026-09-16-scout.png` (on disk, not committed; the
captures are third-party pages). Judged for what Herbert is trying to do: sell
a free audit and show working software, from one person in Adelaide.

1. Humaan, Perth (humaan.com). Warm off-white ground, one giant grotesque,
   deep green ink, a lime mark, pill nav, Lenis smooth scroll, video work
   panels. The closest cousin to the site now, with the green turned down.
2. Bakken & Baeck, Oslo (bakkenbaeck.com). Pure white, one sans, a two line
   sentence as the whole hero, client logos, work tiles with video. No
   decoration. A studio that builds products for others, including AI ones.
3. Mercury (mercury.com). Photographic dark hero, one blue button, custom
   sans, a long page of product screenshots. Sells software to small business
   owners at a premium.
4. Significa, Porto (significa.co). White page, big black grotesque, project
   thumbnails, then a row of flat colour-block tiles. Colour lives in the
   work, not the page.
5. Sanctuary Computer, NYC (sanctuary.computer). Blurred video behind a one
   sentence hero, the studio name in a display serif, client logos, an odd
   instrument widget. The stretch on tone.
6. Metalab (metalab.com). Black, a chrome 3D object, serif "We make
   interfaces", client pills, smooth scroll. The dark studio, included so the
   dark option is judged against the real thing.
7. Raw Materials (therawmaterials.com). Colour-block tile grid, giant
   grotesque, every section its own flat colour. Already in the swipe file.

### Palette, rendered on the real homepage

Boards: `design-pass-site-2026-09-16-{today,p1,p2,p3}.png`, generated by
`design-pass-site-2026-09-16-palettes.py` into `...-palettes.html`. Each is
the M1 homepage (nav, manifesto hero, how it works, the work, industries,
founder, close) at 1440 wide in Bricolage Grotesque and Geist, swatches at
104px above. The structure is held still on purpose so only the colour
differs; structure is the next round.

- Today, what ships now: cream #F5F0E5, ink #0A0A0A, neon green #00FF88
  (#00D924 on cream), ink close.
- Option 1, paper, ink and deep green: paper #FAFAF7 and #F1F0EA, warm-grey
  ink #151719, muted #6A6D6B, one deep green #0B7A3E for the button, the
  eyebrows, the second manifesto line and the closing flood (white type on
  it). The same green Will picked for the paid landing pages (S3, 11 Sep),
  so the two lanes match.
- Option 2, warm charcoal ground: charcoal #17181A and #1E1F22, bone type
  #F4F1EA, muted #9C9A93, the house neon #00FF88 kept as the only colour
  because it reads on dark; the work section flips to bone so screenshots
  read; the close flips to bone with an ink button.
- Option 3, colour blocks: every section its own flat colour. Sand #EDE4D3
  hero, deep green #0F5C3A how it works with bone type, bone #F8F5EE work,
  ink #141414 industries, sand founder, hot orange #FF4D1C close and button.
  The Raw Materials and Significa move. The stretch.

Recommendation: Option 1. Reasons: Will called the neon "a bit harsh" on the
paid pages and picked deep green there; Humaan shows warm-white plus deep
green plus a giant grotesque reading as AU studio craft; it is the least
work to carry across every page; it keeps the site off the three
anti-references (HQ, Linear, SMB template). Option 2 is the strongest look
but drifts toward the dark-studio register the charter set aside, and every
screenshot needs a light section. Option 3 is the most distinctive and the
most work, and orange next to green needs a firm hand on every page.

### Typeface and density, shown large

Board: `design-pass-site-2026-09-16-type.png`. The three manifesto lines at
120px in each candidate, Option 1 palette throughout.

- T1, Bricolage Grotesque 800 display plus Geist body. What ships now.
- T2, Geist only, 700 display with tight tracking. One family everywhere,
  the Bakken & Baeck and Significa move. Quieter, more product-like.
- T3, Instrument Serif roman display plus Geist body. Warmer, older-feeling,
  the Metalab and Sanctuary flavour; sits closer to HQ, an anti-reference.

Recommendation: keep T1. Bricolage is the one thing on the site that reads
as a studio rather than a product, and the manifesto lines were set in it.

Density: the same two sections at today's spacing (130 to 200px between
sections) and tighter (80 to 120px). Recommendation: tighter. Will's
complaint was getting sick of reading; less air between sections shortens
the page without cutting more words.

Will's pick (16 Sep 2026): "i like these two pages: https://www.symphonyai.com/ and
https://www.wix.com/symphony". Neither palette option was picked; the references are
the direction and the bar. Saved to design-taste swipe as
`expressive-bento-symphonyai.png` and `expressive-bento-wixsymphony.png`.

### The two references, dissected

- SymphonyAI (symphonyai.com): near-black ground (#1A1A1A, #000), white Inter, a
  3D animated hero with a scroll-swapped word, then a bento of flat colour tiles
  (blue #0074E8, orange, yellow #FFB600, teal #05D3AB, purple #A933FB, photos with
  colour overlays) carrying big numbers, then one section per industry with a
  coloured dot, three stats in that colour, the product screen framed in a
  rounded panel of that colour, and a pill button in it. GSAP.
- Symphony by Wix (wix.com/symphony): light grey ground (#F3F3F3), the hero as a
  serif regular line then a heavy sans line, eyebrows as {serif in braces}, a
  dark button with a lime arrow chip, AI agents drawn as a named orbit of
  coloured dots (Cal, Quinn, Pax, Remi) in a lilac panel and again on black, a
  marquee of colour tiles with numbers, split colour panels (olive, lilac),
  product mocks in coloured frames. Sells "a full team of AI agents" to small
  business, which is the AI employee framing.
- Shared, and so the thing to clone: AI employees as a named team; colour as flat
  tiles, several of them, not one accent; the product screen framed in its
  tile's colour; a neutral grotesque; big numbers on tiles; rounded panels.
  Where they differ is the ground: one dark, one light.

### Direction boards (16 Sep 2026)

`design-pass-site-2026-09-16-direction-{a,b,c}.png`, from
`design-pass-site-2026-09-16-directions.py`. Each is the homepage restructured to
the references, not just recoloured: manifesto beside an "AI employees" orbit
panel naming the four pilot employees; how it works as three number tiles (45
min, 14 days, from $25k, offer numbers, never proof numbers); the work as a
six-tile bento with the two real screenshots framed in their tile colour and the
other four as text tiles; industries as four panels with a colour dot each and a
framed screen; founder; close. Type is Geist throughout (Inter-like, matching
both references), Bricolage dropped; the serif line in the hero is Instrument
Serif, already loaded.

- A. Light, from Symphony by Wix: light grey ground, white panels, serif then
  heavy sans hero, dark button with a lime chip, lilac orbit panel, Wix tile
  colours (lime, blue, orange, yellow, purple, teal), dark close.
- B. Dark, from SymphonyAI: near-black ground, white type, the house green as the
  only button and the second manifesto line, SymphonyAI tile colours, white
  panels for the audit tile and the receptionist tile, green flood close.
- C. Mixed, both: light ground, the orbit panel and the close in near-black, the
  SymphonyAI tile colours deepened for a light ground, the house green as the
  chip on a dark button and as the 14-day tile, serif then heavy sans hero.

Recommendation: C. It keeps the two live demos (both white UIs) readable on a
light page, gives the SymphonyAI weight to the two places it matters (the team
panel and the close), keeps the house green in the site without leaning on it,
and gives each industry its own colour to carry onto its page and its demo. B is
the boldest and the closest clone but the white product screens fight a dark
ground everywhere; A reads more like Wix's own brand than Herbert's.

Flags: this leaves the May 2026 charter (cream, ink, neon, Bricolage) entirely;
CHARTER.md gets rewritten after the pick. The orbit panel puts "AI employees" on
the home hero, within the research's bound (the four named employees are what a
pilot delivers). Stat tiles from SymphonyAI cannot be copied with client
results; the tiles carry offer numbers only.

Will, 18 Sep 2026, on the three direction boards: "none of these really look
that good - i meant to use those references as an entire design reference, not
just colour, can u show 3 mockups of what the entire site could look like when
trying to use them as reference, and then maybe i can work on them per segment".
Lesson for the register: when Will names a reference, clone its composition
(sections, objects, rhythm, nav, type treatment), not its palette on the
existing page.

### Full homepage clones (18 Sep 2026)

`design-pass-site-2026-09-18-clone-{m1,m2,m3}.png`, from
`design-pass-site-2026-09-18-clones.py`. Each is the whole homepage composed
the way the reference composes its own, with Herbert's content.

- Mockup 1, SymphonyAI cloned: announcement bar, dark nav with a blue pill,
  centred hero with the swapped word ("Our software knows [accountants]") and
  the lit rails (a CSS stand-in for their 3D render), a three-card strip with
  coloured underlines, a stat bento on black (offer numbers and the two
  screenshots), one block per industry with a coloured dot, three points in
  that colour, a pill button and the screen framed in the colour, a "system it
  runs in" block, a centred close.
- Mockup 2, Symphony by Wix cloned: floating pill nav, serif-then-heavy hero
  with the big dark button and lime chip beside the lilac orbit panel, brace
  eyebrows, the tile marquee around a phone, the grey split with the labelled
  orbit, the two-tone panel with notification cards, three grey columns, the
  giant sans-and-serif heading, the dark team orbit with the four employees
  named, the numbered steps with the audit as a chat frame.
- Mockup 3, both composed as one page: Wix's nav, hero, chip button (house
  green) and team orbit on near-black; SymphonyAI's card strip, stat bento and
  four industry blocks on black; Wix's numbered steps; the giant heading as the
  close on black.

Stand-ins to note: the SymphonyAI hero object is CSS, not a 3D render; the
references' photos of people are replaced by colour or product screens until
there are photos; the notification cards, phone and chat frames carry made-up
example states, none of them client results.

Will, 18 Sep 2026, on the clones: "i think we disregard these, and restart from
the very start in the site rebuild, these dont look too great either. im
wondering how my loop started, initially you get references similar to the
vertical, and then i choose and we go from there? what did i do with rob".

Restart. What went wrong, for the record: the 16 Sep scout was heroes only
and never got a reaction; the two references Will then named were answered
with palette boards and then with static CSS mockups of the existing page
structure, and those sites look the way they do because of 3D renders, video,
photography and motion, none of which a static board can carry. The loop as
written says: scout, gut pick, dissect, clone in the real app, steer section
by section with the picked site as the bar. Whole-app decisions after the
pick, never before it.

## [~] Restart: scout, round two (18 Sep 2026)

Seven AI-for-business sites, full pages captured at 1440 (scratchpad
`scout2/`, sheet `design-pass-site-2026-09-18-scout2.png`): SymphonyAI and
Symphony by Wix (Will's two, kept), Sierra, Lindy, Relevance AI, Fin, Harvey
(the stretch). Cookie banners dismissed with reject or close only, never
accept. Will picks by gut; then the charter is rewritten from the pick and
the hero is built for real on a preview branch, motion included, with the
pick as the bar. The M1 site stays live meanwhile.

Will, 18 Sep 2026, on the scout: "idk how i feel about any of these to be honest.
idk how they would compare in the Herbert AI context ... maybe u can do mockups
of what it would look like based off each of these?"

### The lab (18 Sep 2026)

Seven mockups built as real pages with the motion running, one per reference,
on branch `preview/design-lab` under `/lab` (index) and `/lab/<slug>`:
symphonyai, wix-symphony, sierra, lindy, relevance, fin, harvey. Each is the
first screens of the Herbert AI homepage composed the way that reference
composes its own. Not indexed, not in the nav or sitemap, header and footer
hidden, a strip along the bottom switches between the seven. A roman cut of
Instrument Serif loads for the lab only (the site loads italic only). Verified
on the dev server: lint and build clean, console clean, no horizontal overflow
at 375 on any of the seven. Known stand-ins: Sierra's hero needs real footage
of a person or an office and has a labelled blur instead; the knot and the
rails are drawn, where the references use 3D renders; figures in the Relevance
mock are sample data and say so. Headlines vary to fit each reference's
mechanic; the locked manifesto returns once a direction is picked. Delete
`/lab` and `components/lab` after the pick.

Will, 18 Sep 2026, on the lab: "the thing with these demos is its just a copy of
these sites. nothings original ... what are the steps for original design,
there has to be some sort of basis at the start right?"

### The missing step: a concept (18 to 22 Sep 2026)

The loop went positioning, scout, pick, clone. It has no step where an idea
about the business is decided before any reference is looked at, which is
why every round came back as someone else's site with Herbert's words in it.
Steps for original work, as put to Will: a truth inventory (what is literally
true and specific: one person in Adelaide, the job everyone hates, a written
page in their own numbers, one AI employee with a person approving, live in
14 days or free, they own it, real systems to click); one concept sentence
that dramatises one truth, tested by whether the pricing page can be
described from it alone; a design language derived from the concept (one
signature device, what colour means, what motion means, what pictures are
of); references last, per layer, from outside the category; then the section
loop. To be added to design-taste as the step before the scout.

Three territories offered: "Now hiring" (the site as an employer's positions
board turned around), "The written page" (the audit report as the motif),
"Runs itself" (the site is the running system). Recommended "Now hiring".

Will, 22 Sep: "what does runs itself vs now hiring look like". Built as real
pages in the lab, `/lab/concept-now-hiring` and `/lab/concept-runs-itself`,
each with its device running (the position description filling itself in and
a stamp landing; the board of jobs completing with colour meaning only state)
and a strip showing how industries, pricing, the work and the audit or about
page follow from the idea. "Runs itself" keeps the locked manifesto as its
headline; "Now hiring" changes the headline and would need Will's yes on that.

Will's pick (22 Sep 2026): "i think the runs itself", and "add the concept step
as well". Concept step added to design-taste as `loop/concept.md`; SKILL.md,
master.md, scout.md and anti-patterns.md changed to match (claude-skills
04b2aa3). CHARTER.md rewritten around the concept. Now hiring stays in the lab
as a record; its position card may come back as a device on the industry pages.

## [~] M4.2 Home: the hero (options 22 Sep 2026)

Three hero options for "Runs itself", each also carrying one of the open
whole-site decisions (typeface, ground, the board's form), so one pick settles
the hero and those three. Each takes its board from a different object outside
the category, per the concept step. Live at `/lab/runs-itself-hero`, stacked,
each starting when it scrolls into view.

- A. The product window: light paper, Geist throughout, the board as a clean
  software window beside the manifesto. What the concept page showed.
- B. The departures board: light paper, Geist headline, the board as an airport
  split-flap board in Geist Mono, full width under the manifesto, letters
  flipping as each job lands.
- C. The andon board: dark ground, Bricolage display kept from the May site,
  three big lamps with counts (done, waiting on a person, queued) like a
  factory floor andon board, a ticker of the latest job beneath.

6 Oct 2026: a Run again button added to each option on Will's "rerun these".

Will's pick (6 Oct 2026): "i think B is cool, but the whole point of it is to
showcase the product is it not? so only A really makes sense". **A.** That
settles the three open whole-site decisions: Geist throughout, light paper
ground (#FAFAF8), and the board shown as the software itself. Register rule:
the hero's device shows the product, not a metaphor for it (design-taste
`registers/marketing-site.md`).

Built on branch `preview/runs-itself` (cut from the lab branch, main merged
in): `components/Hero.js` rewritten, the board engine moved to
`components/runs/board.js` and the homepage board to
`components/runs/HeroBoard.js`, the header takes the paper ground on `/` only
until the nav gets its own round. The rest of the homepage is still the May
register until its sections come up. `/start` loses its hero link and stays
linked from the footer and pricing. The seven reference clones and the lab's
roman serif were removed from the lab.
Verified on the dev server and in a visible headless browser: lint and build
clean, no console errors, the board starts within a second and finishes by
twelve, no horizontal overflow at 1440 or 375, reduced motion shows the
finished day at once.

Bar round (6 Oct 2026): ours against lindy.ai's first screen at 1440x900,
labels stripped, fresh Sonnet critic. Verdict: ours (B). Gap in the bar: its
product sits below the fold, so the first screen is a claim and logos. Gap in
ours: nothing proves the board is real, because it is "an example office" with
no client name or result. That gap is the deliberate cost of the no client
names, no proof numbers rule (Grain #15); the candidate fix that keeps the rule
is a link from the board to a demo that runs for real, offered to Will as a
tweak, not built.

Tweaks, round 1 (6 Oct 2026). Will: "what does add the demo link or bigger
board look like - can u do the 3 screenshots of the differences for each
section, like u are doing with robs build". So from here every section and
detail goes the Smith way: three options drawn on the real page (changed in the
browser only, the app untouched), stacked on one labelled board with today's
version for reference and zoomed crops where the difference is small, sent as a
PNG. Live pages only when the option is motion.

- Demo link (`design-pass-site-2026-10-06-hero-demo-link.png`): 1 under the
  board, a plain text link; 2 inside the window, a footer bar "This is an
  example office" with "Watch one run for real" (recommended); 3 beside the
  button, a line linking all four demos (a second action, and three of the four
  demos still wait on Will's approval).
- Bigger board (`design-pass-site-2026-10-06-hero-board-size.png`): 1 wider,
  about 60 percent with the headline at 72px; 2 full width under the headline,
  the sub-line and button beside the headline (recommended); 3 off the edge,
  larger and cut by the right edge of the screen.
- Generated by `design-pass-site-2026-10-06-hero-tweaks.py` against the dev
  server; raw captures in `assets-2026-10-06/`.

Also 6 Oct, Will: "lets make the Herbert AI in the top left Herbert AI instead
of herbert ai". Done in the header and the phone menu's header. The footer's
large "herbert ai." is not top left and is unchanged pending Will.

Will: "and then we should go through each little detail as well, like fonts,
spacing, etc." The hero's detail pass runs after the two tweak picks, one
detail at a time, three options each:
1. The logo mark: the black "h" tile still carries the May register's neon dot
   and green glow; under "colour means state" a green dot reads as "done".
2. Headline weight and letter spacing (Geist 700 at -0.045em today).
3. Headline size and line spacing.
4. Sub-line size, colour and position.
5. The button: shape and size, and the "45 minutes" note beside it.
6. Board type: the mono labels, the row text size, the state colours.
7. Spacing: above the headline, between the headline and the board, below
   the hero.
8. Header: nav size and weight, and the header button, which says "Free AI
   audit" with an arrow while the hero's says "Book a free AI audit".

Will, 6 Oct 2026, on the boards: "what 'demo' ? is this not the demo right
there. and why is done on the right and the approved are to the left?"

- Demo link: dropped. The board is the demo; the `/demo/*` pages are a longer
  version of the same made-up example (one firm's season with the emails), made
  for Harry to send prospects, so a link from the board proves nothing the
  board does not. The critic's "nothing proves it is real" gap is answered, if
  at all, by the work section further down (the live property dashboard), in
  its own round. Recorded as a rule candidate: on the homepage, the product
  shown is the demo; do not link out to another example of it.
- Status alignment: a real defect, fixed. Each board row is its own grid, so
  an auto-width status column took each row's own text width and short "Done"
  sat further right than long "Approved by Sarah, sent". The column is now a
  fixed 164px and every status dot starts at the same x (measured: all seven at
  1127px at 1440 wide). Cost: at today's board width the job text wraps to two
  lines, which strengthens the bigger-board tweak. The size board was redrawn
  with the fix.

Picks (6 Oct 2026), Will: "1, and yes make the footer Herbert AI too". Board size
option 1, wider: the board takes about 60 percent, the headline at
clamp(48px, 5vw, 72px), board rows at 15px. Building it found one more thing:
at 1024 wide the board's fixed columns squeezed each job to three or four lines,
so the side-by-side layout starts at 1280 (xl) and narrower screens stack the
headline above a full-width board. Checked at 1440, 1280, 1024, 768 and 375: no
horizontal overflow, statuses aligned, no console errors. Footer wordmark is
now "Herbert AI" (its green dot stays until the logo-mark detail).

Will, 6 Oct 2026: "what would the demo page actually look like? is it just the
same board but goes through more steps, or is there more". Answered with phone
captures of `/demo/accountants?for=Henderson & Co` at four moments (opens,
partway, done, an email opened). The demo is one industry in depth: the
prospect's firm name, a client list with per-client progress, one client's
timeline on a play bar, and the real email that client receives on tap. It is
drawn in the ops-tool look (Inter, indigo for sent), not the new site's.

## [~] Hero detail 1: the logo mark (options 6 Oct 2026)

Board: `design-pass-site-2026-10-06-logo-mark.png`, from
`design-pass-site-2026-10-06-logo-mark.py`. Today: the May register's black "h"
tile with a neon dot and a green glow. 1 wordmark only; 2 the tile kept, redrawn
in Geist, dot and glow removed; 3 the wordmark followed by the board's green
lamp, as if the business itself is running (recommended; it bends "green means
done" into "green means running"). The footer and the phone menu follow the
pick.

Will's picks (6 Oct 2026): "the demo do option 1 for the link then", and "i
like todays detail". So the demo link comes back after all, as option 1, the
plain link under the board ("See it run for an accounting firm"), once Will
saw the demo is one industry in depth rather than the same board; it goes to
`/demo/accountants` with no firm name, which reads "Demo prepared for your
business". The logo mark stays as today, recorded in the charter as the one
exception to "colour means state".

## [~] Hero detail 2: headline weight and letter spacing (options 6 Oct 2026)

Board: `design-pass-site-2026-10-06-headline-weight.png`. Today: Geist 700 at
-0.045em. 1 Geist 600 at -0.04em (recommended: the board reads as the
subject); 2 Geist 500 at -0.03em, the quietest; 3 Geist 800 at -0.05em, the
heaviest, which pushes "More money." onto two lines at 1440 and needs Geist 800
added to layout.js. Generated by `design-pass-site-2026-10-06-headline-weight.py`.
Will's pick (6 Oct 2026): "today". Geist 700 at -0.045em stays.

## [~] Hero detail 3: headline size and line spacing (options 6 Oct 2026)

Board: `design-pass-site-2026-10-06-headline-size.png`. Today: 72px at 1440
(clamp 48 to 72px), line height 0.95, four lines. 1 smaller, 60px at 1.0;
2 same size, looser lines at 1.05; 3 same size, tighter lines at 0.88
(recommended: one dense block that matches the bold weight Will kept). A bigger
size is not offered: measured at 1440, 72px is the largest that keeps four
lines beside the wider board, and 73px breaks a line (80px gave six lines on
the first draw). Generated by `design-pass-site-2026-10-06-headline-size.py`.
Will's pick (6 Oct 2026): "today". 72px at line height 0.95 stays.

## [~] Hero detail: how the text lines up with the board (options 6 Oct 2026)

Will, 6 Oct: "in designing web pages, i assume theres good design behind how
you align elements and stuff? ie having the text centred to the demo on the
right or whatever?" Measured at 1440: the left edge (logo, headline, button) and
the right edge (header button, board, demo link) already line up exactly; the
button sits 3px off the board's bottom by luck, and the headline's capitals
start 22px below the board's top, a near miss. Board:
`design-pass-site-2026-10-06-alignment.png`, each option clean and with pink
guide lines. 1 tops aligned (capitals on the board's top edge); 2 centred on
the board; 3 both edges, capitals on the top edge and the button on the bottom
edge, the gap above the button stretching to fit (recommended). Measured after
drawing: option 1 top 0px, option 3 top 0px and bottom 0px. Notes for whoever
builds it: the capitals start 0.118em below the headline's box (measured from
pixels; canvas font metrics were unreliable), and the page applies margin
changes with a short delay, so the board script converges in settled steps.
Will's pick (7 Oct 2026): "3". Built into `components/Hero.js` as layout, not
an offset: from 1280 up the hero is a two-row grid. Row one holds the text and
the board, so they share a top and bottom; the headline is pulled up 0.118em so
its capitals start on the board's top edge, and the button is pushed to the
row's bottom. Row two holds the note and the demo link on one baseline. The
board fills its cell, so the edges hold whatever the board's height. Below 1280
the items stack in reading order. Measured at 1440 and 1280: capitals within
1px of the board's top (from pixels), button bottom 0px from the board's
bottom, note and link baselines equal; no horizontal overflow at 1440, 1280,
1024 or 375; no console errors.




## [ ] M4.2 Home, section by section
## [ ] M4.3 /pilot and /pricing
## [ ] M4.4 /work, /industries/*, /about

## [~] Hero detail 4: the sub-line (options 7 Oct 2026)

Board: `design-pass-site-2026-10-07-subline.png`, from
`design-pass-site-2026-10-07-subline.py`, raw captures in `assets-2026-10-07/`.
The words stay; only size, colour and position change. Since alignment 3 the
text column has spare space, and the sub-line's position decides where it goes.
Today: 19px #333 under the headline, space above the button. 1 quieter, 17px
#666; 2 moved down to sit just above the button, the space moving between the
headline and the sub-line (recommended); 3 bigger, 22px in ink. All four keep
the button on the board's bottom edge (measured 0px).
Will's pick (7 Oct 2026): "today". 19px #333 under the headline stays.

## [x] Hero detail 5: the button (options 7 Oct 2026)

Board: `design-pass-site-2026-10-07-button.png`, from
`design-pass-site-2026-10-07-button.py`. Today: black pill, 16px, no arrow,
while the header button is a smaller pill with an arrow. 1 add the arrow, the
two buttons then match (recommended); 2 the arrow and squarer corners (10px)
matching the board's window, the header button following; 3 the arrow, 18px
and more padding. The note is unchanged in all three, and every option keeps
the button's bottom on the board's bottom edge (measured 0px).
Will's pick (7 Oct 2026): "2". Built: the hero button gets the arrow and 10px
corners; the header button goes to 8px and the phone menu's button to 10px.
The pill-shaped buttons on the other pages (`AuditButton` in
`components/site/shared.js`) stay until their pages come up. Measured at 1440
and 1280: button bottom 0px from the board's bottom, no overflow at 375, no
console errors.

## [x] Hero detail 6: the board's type and colours (options 7 Oct 2026)

Board: `design-pass-site-2026-10-07-board-type.png`, from
`design-pass-site-2026-10-07-board-type.py`. Each option changes one thing.
Today: Geist Mono for the header and times, employee name in ink, job in #333,
status words in green or amber. 1 no mono, the header and times in Geist;
2 the job first, the job in ink medium and the employee name in grey; 3 colour
only on the lamp, the status words grey and the dot carrying the state
(recommended: closest to "colour means state"). Stills show the finished day,
so every lamp is green; while the board runs, waiting rows show amber lamps
the same way.
Will's pick (7 Oct 2026): "today". The board's type and colours stay.

## [x] Hero detail 7: spacing (options 7 Oct 2026, picked 10 Oct 2026)

Board: `design-pass-site-2026-10-07-spacing.png`, from
`design-pass-site-2026-10-07-spacing.py`, each option as the whole 1440x900
first screen and again with the gaps measured. Today: 80px above the board's
top, 48px between the columns, 115px below; 143px of the next section shows
above the fold. 1 tighter, 56 / 40 / 75px, 207px of the next section shows with
its heading cut at the fold (recommended); 2 more air, 112px above and 147px
below with the column gap kept, 79px of the next section shows; 3 exactly one
screen, the hero filling the space under the header with the content centred,
the next section starting at the fold. Found while drawing: any column gap over
48px narrows the text column enough that "More money." breaks onto two lines
at 72px, so the gap can only shrink.
Will's pick (10 Oct 2026): "select 3 out of the choices", option 3, exactly one
screen. Built from xl up, where the text and the board sit side by side: the
hero fills the screen under the header and centres its content, with 32px as
the least padding above and below. Below xl the stacked hero is taller than a
screen anyway, so it keeps today's padding.

## [x] Hero detail 8: the header (options 10 Oct 2026, picked 10 Oct 2026)

Board: `design-pass-site-2026-10-10-header.png`, from
`design-pass-site-2026-10-10-header.py`, each option as the header at full size
and the whole 1440x900 first screen. Today the nav is five 14px medium links in
ink and the header button reads "Free AI audit" while the hero's reads "Book a
free AI audit". The header does not follow on scroll and the hero now fills the
rest of the first screen, so on the homepage the header button only ever shows
beside the hero's. 1 match the hero, the header button reads "Book a free AI
audit" in white, nav unchanged; 2 quieter nav, option 1's button with the nav in
regular weight and #555, ink on hover (recommended); 3 no header button on the
homepage, nav to the right edge, other pages keep it. Found while drawing: the
header is 75.5px with the button and 69px without, so option 3 needs the header
fixed at 75.5px to keep the hero ending on the fold.
Will's pick (10 Oct 2026): "3". Built: the header button is left off the
homepage only (every other page keeps it), and from md the header is fixed at
76px, so it is the same height with or without the button and the hero's
one-screen height in Hero.js reads 76px too. With the button gone the nav's
right edge lands on the board's right edge (1312px at 1440), the way the logo's
left edge lands on the headline's. Phones are unchanged; the button was never
in the phone header. This was the last hero detail.

## [x] Homepage section 2: How it works (options and pick 10 Oct 2026)

The hero is done (all eight details picked and built, 10 Oct 2026). Board:
`design-pass-site-2026-10-10-how-it-works.png`, from
`design-pass-site-2026-10-10-how-it-works.py`, each option drawn in place of
today's section on the real homepage at 1440 and shown whole in its finished
state. The options run at `/lab/how-it-works`
(`src/app/components/lab/HowItWorksOptions.js`), each with a Run again. The
heading, the audit button and the pricing link are the same in all three.
Today: the May register, cream, Bricolage, three columns, 971px, 173 words of
reading. A the first month as a board, one product window from the audit on day
1 to the first AI employee live on day 18 with the system queued for month 2
and the price beside each step, 924px, 21 words outside the window; B three
steps set plain, today's words on paper and Geist, nothing moves, 884px, 176
words; C each step shows what you get, the audit's written page, the first AI
employee running and the whole office's board beside the three steps, 1705px,
131 words of reading plus 156 inside the windows (recommended: it shows the
product at every step, Will's test for the hero).
Will's pick (10 Oct 2026): "B". Built in `src/app/page.js` as drawn: paper
ground with a hairline under the hero, the heading in Geist bold (36 to 52px,
left edge on the hero headline's at 128px), three columns ruled at the top with
"Step 1" to "Step 3", today's words from `RUNGS`, the audit button matching the
hero's, and no reveal animation. 884px tall at 1440; stacked at 375 with no
overflow. Options A and C stay in the lab until it is removed.

## [~] Homepage section 3: The work (options 10 Oct 2026)

Board: `design-pass-site-2026-10-10-the-work.png`, from
`design-pass-site-2026-10-10-the-work.py`, each option drawn in place of today's
section on the real homepage at 1440 and shown whole. Options at
`/lab/the-work` (`src/app/components/lab/WorkOptions.js`); nothing moves. The
two screens are the ones /work already uses (the property dashboard, live with
example data, and the accountant demo); the brokerage hub is never a picture
(de-branded only, gated on the client) and the marketing engine is internal, so
both stay as words. Today: the May register, cream, Bricolage, four white
cards with a green dot on every tag, 977px. A two screens, two lines, 1210px
(recommended: the section's job is proving the boards above are real); B four
systems set plain as a ruled list like How it works, 788px, no pictures; C the
live dashboard large with the other three beside it, 1099px.
Will's pick: (pending). Paused 11 Oct 2026: Will, "are we not going to go
through the things in section 2 ?". The section-level pick is followed by the
section's details, as in the hero round; this resumes after How it works'
details.
Will's pick (13 Oct 2026): "C - i think we need to have a different visual, and
what does clicking actually take you to". Clicked through: the dashboard opens
dashboard.herbert-aisolutions.com in a new tab (Northbridge Property Co.,
mock data, no login), whose Requests page shows an orange developer line
("Running in mock data mode. Set CLIENT API env vars...") and requests dated
late May; the demo opens /demo/accountants, playing; the hub and the marketing
engine both open /work, where they are paragraphs with no picture.

## [x] The work, option C's large visual (options and pick 13 Oct 2026)

Board: `design-pass-site-2026-10-13-work-visual.png`, from
`design-pass-site-2026-10-13-work-visual.py`; running at `/lab/the-work-visual`
(`src/app/components/lab/WorkVisualOptions.js`), C's layout with the tighter
spacing. 1 the accountant demo playing in a frame, the dashboard moving into
the list (recommended: on this site, so nothing goes stale, and it moves the
way the hero does); 2 the dashboard's requests table as a still without the
warning (needs the warning and dates fixed in the dashboard first); 3 the
property office drawn as a board in the site's style, clicking to the real
dashboard.
Will's pick (13 Oct 2026): "fix the dashboard and 2". The dashboard (repo
herbert-ai-dashboard, 85e4128, live the same day): the mock-mode warning is gone
from the Requests page, and the demo's dates move forward by whole days so the
newest request is always today or yesterday. The website: The work built as C
in `src/app/page.js`, the large visual a fresh still of the live requests table
(`public/work/property-dashboard-requests.png`, the Received column left out so
the picture never shows a date), cropped to the top of the table, with "All the
systems" under the list. 824px at 1440x900, so 76px of the next section shows;
on a 1280x800 laptop it is 18px short of that.

## How it works, details (from 11 Oct 2026)

The details of the built option B, one board each, the way the hero went:
1 the words, 2 the heading size, 3 the step label and price line, 4 the
closing button and link, 5 the spacing.

## [x] How it works detail 1: the words (options and pick 11 Oct 2026)

Board: `design-pass-site-2026-10-11-hiw-words.png`, from
`design-pass-site-2026-10-11-hiw-words.py`, the three steps close up at 1440
with only each paragraph changed. Today: the old site's words, 48, 32 and 40,
120 in all. 1 trimmed, two short sentences each keeping what happens, how long
and what they get, 71 words (recommended); 2 one line each, 32 words, losing the
audit's "three jobs, in your own figures" and the pilot's approval line; 3 three
facts each as short ruled lines, 55 words.
Will's pick (11 Oct 2026): "3 - i dont like the use of the language where it
says 45 minutes with Will - id prefer the copy to be generalised across the
board. so maybe something like 45 minutes spent auditing your business or
something". Built: each step is three ruled facts from a `facts` field on
`RUNGS` (components/site/shared.js); the audit's first fact reads "45 minutes
auditing your business". Across the board: every "45 minutes with Will" or
"Forty five minutes with Will" in site copy now says what happens instead (the
`RUNGS` body, /contact, /faq, /pilot description and FAQ, /pricing twice, the
industry pages and the demo pages), and the /pilot FAQ answer no longer has Will
as the one who quotes ("you get a quote for the pilot"). Left as they are, being
about who builds it rather than a step: the founder note on home, /about, the
FAQ answers on who builds and who you deal with, the reply previews on the
forms, and "call Will" on the demo pages. 856px at 1440, no overflow at 375.

## [x] How it works detail 2: the heading size (options and pick 11 Oct 2026)

Board: `design-pass-site-2026-10-11-hiw-heading.png`, from
`design-pass-site-2026-10-11-hiw-heading.py`, the whole section at 1440 with
only the heading changed. Today 52px on two lines (the hero is 72px, the step
titles 24px). 1 smaller, 40px on two lines, the hero staying the only big type
(recommended); 2 bigger, 64px on two lines; 3 one line, 44px across the width.
Will's pick (11 Oct 2026): "today". The heading stays at 52px on two lines;
nothing to build.

## [x] How it works detail 3: the step label and the price line (options 11 Oct 2026, picked 12 Oct 2026)

Board: `design-pass-site-2026-10-11-hiw-label-price.png`, from
`design-pass-site-2026-10-11-hiw-label-price.py`, the three steps close up at
1440. Today "Step 1" in grey above each title and the price in ink under the
facts. 1 price as the closing ruled line, a touch bolder, so each column is one
list (recommended); 2 price under the title in grey; 3 no step label.
Will's pick (12 Oct 2026): "today - should the prices even be shown? is that
good to do or not". Label and price stay as they are. On the question: the
16 Sep decision (publish, small number first; `product/research/markdown/
identity-2026-09-16/pricing-and-the-small-first-yes.md`) still stands, since
its check (Harry's "Price" reason, reviewed after ten audits) has not run. The
softer middle way offered: drop "$25,000" from the homepage's step 3 only and
leave it on /pricing, where the "you will be told" sentence sits.

## [x] How it works detail 4: the closing button and link (options and pick 12 Oct 2026)

Board: `design-pass-site-2026-10-12-hiw-close.png`, from
`design-pass-site-2026-10-12-hiw-close.py`, the section from the steps down at
1440. Today the black audit button with "See how it's priced" beside it
(recommended: both next steps after the prices). 1 button only; 2 link only;
3 both as links, the audit a bold underlined link.
Will's pick (12 Oct 2026): "2 and keep". Built: the section closes on "See how
it's priced" alone, the audit button removed (the hero's is one screen up and
the page ends on one). "keep": the prices stay on all three steps, including
"From $25,000" on the homepage. 828px at 1440, no overflow at 375.

## [x] How it works detail 5: spacing (options and pick 12 Oct 2026)

Board: `design-pass-site-2026-10-12-hiw-spacing.png`, from
`design-pass-site-2026-10-12-hiw-spacing.py`, the 1440x900 screen on scrolling
to the section, clean and measured (above the label / heading to steps / steps
to link / below the link). Today 129 / 64 / 66 / 131px, 828px tall. 1 tighter,
97 / 48 / 50 / 99px, 732px; 2 more air, 161 / 80 / 66 / 163px, 908px, fixed;
3 one screen like the hero, content centred, 900px at that screen
(recommended). 2 and 3 look almost alike at 900px tall and differ on other
screens.
Will's pick (12 Oct 2026): "1 - i think the hero is the main, and then it tells
a sort of story with the next few sections, so they all show a bit of the next
section". Built: 96px above and below, 48px heading to steps and steps to link,
at every width (the md overrides dropped). 732px at 1440; on scrolling to it,
168px of the next section shows under it. Phones unchanged. How it works is
done; The work resumes. The rule for the sections after it: sized so each
shows a bit of the next, the hero alone filling one screen.

## The work, details (from 13 Oct 2026)

1 the two rows that only open a paragraph, 2 the labels and link words. The
heading and spacing follow How it works.

## [~] The work detail 1: the two rows that only open a paragraph (options 13 Oct 2026)

Board: `design-pass-site-2026-10-13-work-rows.png`, from
`design-pass-site-2026-10-13-work-rows.py`. Today the brokerage hub and the
marketing engine both say "Read about it" and open the top of /work. 1 each
opens its own spot on /work, worded "Read its write-up"; 2 named, not linked
(recommended); 3 only what can be opened, the two rows removed.
Will's answer (13 Oct 2026), none of the three: "i was thinking maybe u can just
generate what the other things would look like, and then the link goes to
that? that way it looks very polished and we can edit how the generation
looks". Agreed as coded pages rather than generated images (image models garble
interface text and invent features; a coded page is exact, can move, and is
edited like any section), each labelled an example with made-up data. Will:
"go". Built: `/work/marketing-engine` and `/work/operations-hub` on
`components/runs/ExampleSystem.js` (the system's morning as a running board
beside what it does, then the audit). The homepage rows now say "See an
example". The hub page is held: `HUB_EXAMPLE_CLEARED` in
`components/site/shared.js` is false, so a production build returns 404 for it
and the homepage keeps the plain /work link (checked with a production build);
preview and local show it. It goes live when the client has said a de-branded
demo is fine (M2.1). Screens: `assets-2026-10-13/example-*.png`. Both pages get
their own detail pass next.

## Foundations round (13 Oct 2026)

Will paused the section pass to settle the site's foundations: "the point of
the page is to look visually appealing and grabs the eye, flashy and cool
visuals ... lets discuss the foundations and skeleton of the website". Settled
so far, all 13 Oct 2026:
- Industries, named as industries: Health, Property, Trades, Hospitality,
  Finance ("yes to the names"). Slugs follow, with redirects; /demo/* links
  stay.
- AI employees are the site's unit: a homepage roster and a page replacing
  "What gets built" ("yes to AI employees").
- Each AI employee has a plain first name beside its job and a dot-grid avatar
  ("job names plus dot avatars - something like Steve - Front Desk"); the
  avatar's dots light green when a job finishes and amber while it waits on a
  person. Clients name their own at kickoff ("we can have clients name their
  AI employee so it feels personal to them").
- "Bottleneck Pilot" is renamed "your first AI employee" across the site,
  skills and sales docs ("first AI employee"); contracts may still say pilot.
- Motion: three levels built to judge by feel at `/lab/motion`
  (`src/app/components/lab/MotionDemo.js`): 1 as the charter is now, 2 motion
  shows the system working (cards play their job, counters run, Approve gets
  pressed), 3 one scroll scene (the section holds and a tilted screen plays
  each employee's job, a cursor pressing Approve). Recommended 2 everywhere
  and 3 at most once a page.
Will's pick on motion (13 Oct 2026): "2 across the site plus 3 on the
homepage, names are good. instead of Ruby can u do Emma". Written into
CHARTER.md ("Motion shows the system working", "The AI employees"). The roster:
Steve, Penny, Max, Emma, Archie, Tess. Built the same day: the roster is
homepage section 2 (`components/runs/EmployeesSection.js`, data and avatar in
`components/runs/employees.js`), right after the hero. From 1024px it is the
scroll scene (six employees, 60vh of scroll each, the screen tilted in depth, a
cursor pressing Approve); below that, and with reduced motion, a grid of cards
that each play their job once on view. Checked at 1440 (headless, through the
scene), 600 (cards play through) and 375 (no overflow). Screen:
`assets-2026-10-13/home-employees-scene.png`. Its details come next.

## AI employees section: first round of tweaks (13 Oct 2026)

Will: "yeah does feel a bit long, and i dont like how for each employee u have
to keep scrolling for the jobs queue to keep going, maybe we can scroll through
each employee, and the jobs queue automatically activates? i was thinking going
from the hero to the next section having graphic animations again is a bit much
as well? idk what do u think". Agreed and built: scrolling now only picks the
employee and the active one's day plays by itself (650ms a step: the avatar
works, three lines, the cursor presses Approve, green); the scroll is 33vh an
employee, about two screens in all (1782px at 1440x900, down from 2340); and
the section moves after How it works, so the page goes moving, calm, moving,
calm (Hero, How it works, AI employees, The work).

## [x] The Work, done properly (options and pick 13 Oct 2026)

Will: "feels better, lets do the work section next properly", and "the title
for each section should be capitalised" (section labels now title case, in
CHARTER.md). Option C was picked before the foundations round; the section is
redrawn around what exists now (each system's own visual) and its place (after
the AI employees scene, so calm until the visitor interacts). Board:
`design-pass-site-2026-10-13-the-work-2.png`, from
`design-pass-site-2026-10-13-the-work-2.py`; running at `/lab/the-work-2`
(`src/app/components/lab/WorkSectionOptions.js`). Today C as built, 824px.
A option C with the list as switches, clicking swaps the big screen and plays
it once, 853px (recommended); B four screens at once in a 2x2 grid, hover
plays, 1342px; C tabs over a full-width stage, 1207px. The hub's visual stays
off the live site until Rob clears it (words in its slot until then).
Will's pick (13 Oct 2026): "i think A, but lets capitalise the wording, and
instead of having currently building, live click in, etc, we have the industry
name above it?". Built as `components/runs/WorkSection.js` on the homepage:
titles in title case ("A Property Manager's Dashboard", "An Accountant's
Document Chaser", "An Operations Hub for a Finance Brokerage", "A Marketing
Engine"), each under its industry (Property, Finance, Finance, Trades; the
engine's example is a plumbing business), the link words carrying what a click
does. Opens on the dashboard still; clicking swaps the screen and plays it
once. 865px at 1440x900 (35px of the next section shows); on phones the
caption under the screen hides because the list repeats it.

## Industries research before more sections (13 Oct 2026)

Will: "for some of these demo systems, they are just the AI employee again, eg
for the accountants document chaser. i think you should do some research into
these industries, and then determine actual AI Employees that we can build, and
then what an entirely built system would look like as well. and then the
marketing engine thing isnt really industry specific ... maybe we can have it
as Herbert AI products at the end of the entire page ... i feel as if it would
only really work for a business that is doing consumer based business, such as
trades". Five research briefs running in parallel (Health, Property, Trades,
Hospitality, Finance), each to `product/research/markdown/industries-2026-10-13/`:
the jobs that cost each business most, the software they run and whether it
has an API, four to six buildable AI employees, what the full system would look
like, who already sells to them, and the most convincing visual. The Work,
Industries and the AI employees roster are redrawn from the synthesis.

## Ideation round (13 Oct 2026)

Will, after the research: "i was thinking you would ideate or something as
well, based off the research into the different industries, and then come up
with ideas for different AI employees, as opposed to just doing what is already
in the industry". Five ideators ran in parallel on the research, seven lenses
each, 30 ideas kept, judged across industries in
`product/research/markdown/industries-2026-10-13-ideas.md`. Top five: Gus ·
Recoveries (property), Vic · Margins (trades), Fern · Scope (finance), Rita ·
Rebookings (hospitality), Joy · Milestones (health); Ray · Promises works in
every industry. Proposed homepage roster: those six, with the conventional leads
(Hazel, Emma, Max, Clara, Nora) and the first six names on the industry pages.
The visual pattern for every one: one line from a real record lighting up, one
card with one approve, one counter moving.
Will's pick on the roster (14 Oct 2026): "yes, the names u have are good".
Gus, Vic, Fern, Rita, Joy, Ray. He then asked for the homepage sections.

## Homepage sections settled (14 Oct 2026)

Will: "yes and products now - i saw how there is Wispr Flow, a product of Wispr
AI. i was thinking of doing a similar sort of strategy". The eight sections and
the product-naming pattern are in CHARTER.md ("Settled: the homepage"). Build
order: the roster swap and hero rows, then Industries (Property's system drawn
three ways, the other four follow the pick), then The Work, Products, Who Builds
It and Book the Audit, three options each. The marketing engine's product name
is Will's call before Products is drawn.

## [x] Roster swap and hero rows (14 Oct 2026)

Built from the settled roster: `components/runs/employees.js` carries Gus ·
Recoveries, Vic · Margins, Fern · Scope, Rita · Rebookings, Joy · Milestones
and Ray · Promises, each with a new 7x7 glyph (a dollar sign, three bars, a
page with one line lit, a return arrow, a flag, a tick), three lines of a day
from the ideation demo moments, and a stat with its own label ("$11,620 found
this month", "38 quotes checked"). The hero board's rows are the six at work
across five example businesses, so the hero introduces what the scroll scene
deepens; its header now reads "Today · five example businesses" (was "an
example office", one office cannot hold five industries). Found and fixed on
the way: a hydration error whenever reduced motion was on, because framer's
useReducedMotion is null on the server; reduced motion is now read with
useSyncExternalStore and a server snapshot of false. Checked headless at 1440
in both motion modes, no errors, and at 600 wide. The per-employee scene
treatment (one record line lighting up, one card, one approve, one counter) is
the next three-option board.

## Product name placeholder (14 Oct 2026)

Will: "we'll come back to this, Herbert Reach as a placeholder for now". The
Products section is drawn with "Herbert Reach"; the name is not final.

## [~] Industries: Property's system three ways (options 14 Oct 2026)

Homepage section 4 in layout A: the five industries listed beside one big
screen showing the active industry's full system. Property first, three ways,
from `industries-2026-10-13/property.md` sections 4 and 6; the other four follow
the pick. Board: `design-pass-site-2026-10-14-industries-property.png`, from
`design-pass-site-2026-10-14-industries-property.py`; running at
`/lab/industries-property` (`src/app/components/lab/IndustryOptions.js`), each
in place at 1440 then the screen close up. A the hub's morning, the approvals
screen at 7am with three decisions from Emma · Maintenance, Kate · Renewals and
Rose · Arrears approved one by one, the week's count and four boards beside;
B one repair start to finish, the tenant's 11:42pm text, the overnight
timeline and the property manager's single 7:05am approval on a split screen
(the research's pick; recommended); C the maintenance board with a no-hot-water
card moving New to Done overnight. Every name, address and figure is made up.
Found while drawing: the screen frame was 720px with 450px of content, a third
blank; now 520px.
Will (15 Oct 2026): "hmmmm im not sure. what is the point of this section,
we're showing demo dashboards, or how an employee might work". Answered: A and
C are dashboards the page already shows (hero, The Work, the example pages),
B is how an employee works (the scroll scene above it); the job nothing else
does is recognition, the visitor's own industry in its own words. Will: "show
me the recognition version". These three move to the Property industry page
(B as its lead visual, per the research).

## [~] Industries: the recognition version three ways (options 15 Oct 2026)

Board: `design-pass-site-2026-10-15-industries-recognition.png`, from
`design-pass-site-2026-10-15-industries-recognition.py`; running at
`/lab/industries-recognition` (`src/app/components/lab/IndustryRecognitionOptions.js`),
the same layout A with Property active. 1 the week: the admin jobs with the
hours each takes at an example agency, an AI employee attaching to each job it
would take, the software named underneath (recommended); 2 your software with
the employees in it: the systems the agency runs as a row, the employees
appearing between them with lines to what each reads and writes; 3 the team:
the industry's AI employees as a team sheet. Hours are the research's estimates
for an example agency and say so; shown as the size of the job, never a saving.
Will (15 Oct 2026): "i think id rather go back to yesterdays". The recognition
version is declined for the homepage; the Industries section shows each
industry's system or one job through it, from the 14 Oct board.
Will's pick (15 Oct 2026): "ok B". One job start to finish through the system,
on a split screen: the customer's message, the overnight timeline, the one
approval. Property as drawn; Trades, Health, Hospitality and Finance to follow
in the same shape from each research file's "what the website should show". The recognition content (the industry's jobs, hours and
software) belongs on the industry pages.

## [x] Industries built: five stories (15 Oct 2026)

Built from the B pick: `components/runs/IndustriesSection.js` (layout A, the
five industries listed beside one big screen, calm until clicked, opens on
Property), `components/runs/OneJob.js` (the one shape: the customer's message,
what happened with timestamps, the one approval, the day's count) and
`components/runs/industries.js` (the five stories, each the visual its research
file recommended: Property one repair after hours with Emma; Trades one quote
request answered in 52 seconds with Max · Sales Coordinator; Health one
cancellation filled by 8:11am with Hazel · Waitlist; Hospitality one function
enquiry answered in service with Clara · Functions; Finance one client's reply
read against last year's return with Nora · Tax Intake and Penny). Sits after
AI Employees and before The Work; the old cream industries strip is gone.
Checked headless: all five play to their approval, no errors, no overflow at
375; 94px of the next section shows at 1440x900, 6px at 1280x800. Sheet:
`design-pass-site-2026-10-15-industries-built.png`. Will's tweaks next, then
the section's details.

## Not on Track (15 Oct 2026)

The rebuild had a track.json for a day so the track mod could show it. Will:
"track doesnt really fit into a website redesign though, so it doesnt make
sense". Removed. This ledger is the rebuild's state; Track stays for builds
with milestones and gates.

## [x] The ladder named, the section renamed, The Work folded in (15 Oct 2026)

Will: "i was thinking we have a different sort of graphic for each thing. and
ive just realised for industries, it says what the graphic is meant to be, ie
an operations hub for a property agency, an office system for a trade
business, etc so the graphic doesnt actually reflect that. and im thinking the
industries page should actually be about the entirely built system, so maybe
we call that section Operating Systems or something. i think we define the
steps as being AI audit, AI employee, and then AI Operating System". Agreed:
the one-job split screen is the AI employee again, the right visual for the
AI Employees section and the industry pages, the wrong one under a list that
names a system. Asked two consequences: fold The Work into this section (the
built screens were going to appear twice on one page) and do the vocabulary
ripple in the same session. Will: "yes fold it in, AI Operating System is
good". So: the ladder is AI Audit, AI Employee, AI Operating System (step 3
on the site was "The system it runs in", now "Your AI operating system");
section 4 is Operating Systems, each industry’s entirely built system on the
screen, with the built ones carrying an open link and a Built tag; The Work is
gone and the homepage runs at seven sections; the five one-job stories move to
the industry pages. The list keeps the specific names (operations hub, office
system, patient board, functions office, season board) rather than "AI
operating system" five times.

## [~] Operating Systems: Property three ways (options 15 Oct 2026)

Board: `design-pass-site-2026-10-15-operating-systems.png`, from
`design-pass-site-2026-10-15-operating-systems.py`; running at
`/lab/operating-systems` (`src/app/components/lab/OperatingSystemOptions.js`),
layout A with Property active, today’s section first for comparison. All from
the Property research’s system section (section 4: the nine modules, the
hand-offs, the PMS that stays the trust ledger). 1 the hub whole: the app
shell, nine modules down the side with their counts, the approvals home screen
at 7am with three decisions approved one by one, the four boards’ numbers and
the six AI employees on the board underneath (recommended: the first version
the research scopes, and the one a visitor can picture logging into); 2 the
office map: one property’s record in the middle with its comms log and the
PMS, the six modules around it each with its employee, a job travelling the
wires and the employees handing work to each other (Owen’s inspection raises
a tap with Emma, Kate checks open maintenance before recommending a rent); 3
one day on the system: every module as a lane across a Tuesday with a now-line
moving, the day’s count and the person’s minutes on the right. Every name,
address and figure is made up. Found while drawing: 1 left its bottom third
blank until the four boards’ numbers went in; 2’s Maintenance panel overflowed
at four lines, now three; 3’s afternoon pills ran into the count card, moved
earlier and shortened.

## [~] Operating Systems: one screen per industry (second board, 15 Oct 2026)

Will on the first board: "i was thinking we could have a different looking
dashboard for each industry. i assume this dashboard you have made is based
off the smith build. are you able to look into what industry specific
dashboards or software look like to get a general idea, or even just think of
different looks/layouts and stuff for each industry dashboard. i like 1 though,
maybe if we can have it read a bit cleaner/less cluttered so it is easier to
follow?" (The Property screen was drawn from the property research, not the
Smith build; the shape, an approvals queue, is the hub’s shape, so the point
stood.) Five research agents looked at what each industry’s software opens to
(product/research/markdown/dashboards-2026-10-15/<industry>.md, screenshots
seen and named, what was not seen said so), and each screen is drawn in that
idiom. Board: `design-pass-site-2026-10-15-operating-systems-2.png`, from
`design-pass-site-2026-10-15-operating-systems-2.py`; running at
`/lab/operating-systems`, one section per industry with that industry active in
the list. Property: option 1 cleaned to three regions (the modules down the
side, the three decisions one line each, the week and the team), the research
confirming the idiom (a left rail of nouns, lists with who is on them, one
amber panel for the decision). Trades: the dispatch board (technicians as
rows, hours across, a now-line) over a pipeline strip with each AI employee
under its column, the one reply waiting on the owner on the right. Health: the
appointment book (time down the side, practitioners across), the cancelled
2:15pm the only dashed block, the wait-list offers the one approval. Hospitality:
the functions sales view (stages with counts and dollars, cards by stage, the
40th moving across with its timeline, deposits and rebookings, the week along
the bottom). Finance: the season board (five stages with count pills, the fat
waiting-on-client column, the AI employee as each card’s last line, a reply read
against last year’s checklist, one request approved). Colour stays state only:
appointment and job types are drawn as neutral tints, never the incumbents’
colour-by-type. Every name and figure made up, each screen says so. Checked
headless: all five play, no errors with motion on or off. Awaiting Will’s eye.

## [~] Operating Systems: saying the difference, A B C (15 Oct 2026)

Will on the second board: "i think these look good, but one thing i realised
is that there is likely systems that already exist for each of these
industries that are widely used. so im wondering how i can differentiate
myself from that ... at the moment it just looks like im selling a product
that these businesses already use?" and then "the idea that these systems
already exist in a monopolised version by existing companies is really
killing my ambition, but at the same time i am selling the automation layer
that is specific to a business, not generalised". The answer is in the 13 Oct
research, section 4 of each industry: the system of record is taken and cheap
(PropertyMe, ServiceM8, Cliniko, the booking platform, Xero), and the work
between the systems is open: the shared inbox as a work queue, the whiteboard,
the spreadsheet, the person’s memory. The incumbents are workbenches a person
operates; this is a workforce with one person deciding. The second board’s
screens had been drawn in the incumbents’ idioms on purpose and overshot into
"the product they already use". Board:
`design-pass-site-2026-10-15-difference.png`, from
`design-pass-site-2026-10-15-difference.py`; running at
`/lab/operating-systems-abc` (`src/app/components/lab/DifferentiationOptions.js`).
In all three the list names the gap beside the software (the work between
PropertyMe and your inbox; the office in front of ServiceM8; beside Cliniko:
the waitlist, recalls and funding; the functions office beside the booking
system; the season board beside Xero). A say it on the screen: the hub as
picked with the record named and kept in the frame and what is gone named,
heading "You keep your software. This is where the work gets done."
(recommended); B the motion is the difference: the manager’s own list for the
day in her words, thirteen of fourteen struck through by named employees, one
tap left for her, heading "Your software stays. The day runs itself."; C lead
with what is replaced: the desk, PropertyMe kept, the inbox, the whiteboard and
the spreadsheet going, one screen underneath, heading "Your software stays.
The inbox, the whiteboard and the spreadsheet go." Named software is named in
text only, never a logo. Awaiting Will’s pick.

## Wrong direction: naming the incumbents (15 Oct 2026)

Will on the third board: "i think this is going in the wrong direction", then
"naming propertyme, cliniko, etc. i think we need to think of what these
Operating Systems actually would be/look like. like how we found how we can
ensure the AI Employees exceed their 3500 valuation to the business, we need
to do the same sort of thing for the operating systems for each industry".
So: no incumbent names on the page (the A, B, C board’s list lines are out,
and the in-frame record bar with them); the section waits on a definition
and value pass per industry (what the operating system is for a 3 to 20
staff business, and how it clears its from-$25,000 price in that business’s
figures, the way each AI employee was shown to clear $3,500). That pass runs
under the quantify method in product/research/markdown. The five screens from
the second board stay as drawings until the definitions say what each
screen should show.

## Operating Systems: the definition and value pass (15 Oct 2026)

Done under the quantify method in the files repo:
`product/research/markdown/operating-systems-2026-10-15.md` with five
per-industry files. Each system is the roster on one board with the hand-offs,
one queue and the owner’s view; each has a value case in the reference
business’s figures (time at the staff rate, revenue after margin,
subscriptions not rented) against $37,000 to $58,000 in year one, and a floor
below which the owner is told no. Trades 1.3 to 3.8 times the price and
Property 1.1 to 3.7 clear it with room; Hospitality (0.7 to 2.4 on money) and
Health (0.6 to 2.1) clear it at the reference business; Finance (0.4 to 1.2)
only in the strong case, so its line stays to hours. For the section: each
screen becomes the owner’s view (Property’s Monday page, the trade
owner’s phone at 7am, the clinic’s weekly page, the venue’s board with a
till strip, the principal’s August Tuesday) with the model’s example line
under it, figures labelled example, no software names, no headcount; Property
first, Trades second, Finance last. The second board’s drawings are the
starting point, re-pointed. Awaiting Will’s read.

## [x] Operating Systems built: the owner’s view, five industries (15 Oct 2026)

Will: "go". Built from the model (operating-systems-2026-10-15.md, section 7
of each file): `components/runs/OperatingSystemsSection.js` (layout A, the
five industries listed beside one big screen, calm until clicked, then that
screen plays once; the model’s line for an example business under the
screen, said to be example figures; a built system carries its open link and
a Built tag; `initial` and `autoplay` props for the lab) and
`components/runs/os/` (shared frame, scaler, dots and roster glyphs; one file
per screen, each taking `play`). Property: the owner’s Monday page, six tiles,
the week as a job list with the employee on each row, one approval card, one
grey line about hours. Trades: the dispatch board with the owner’s 7am figures
under it, the one reply waiting on him, the morning’s feed. Hospitality: the
functions board with the till strip above it and the 40th moving across.
Health: the appointment book with the owner’s weekly page beside it. Finance:
the season board with the on-time figure, every waiting card saying what is
missing and since when, hours never dollars. No software names anywhere on
the screens. Order Property, Trades, Hospitality, Health, Finance. On the
homepage it replaces Industries and The Work (`page.js`); `IndustriesSection`,
`OneJob` and `WorkSection` stay in the tree for the industry pages and /work.
The lab page `/lab/operating-systems` now shows the real section five times;
the named-incumbents page is gone. Found while building: the Finance and
Hospitality card stacks were implicit-track grids that sized to the longest
line and spilled over their columns; `grid-cols-1` on the stacks fixed it.
Checked headless: lint clean; no errors or overflow at 1440, 1280 and 375 in
both motion modes with every tab clicked; the section is 810px at 1440x900
(90px of the next shows) and 798px at 1280x800. Sheet:
`design-pass-site-2026-10-15-operating-systems-built.png`. Will’s eye next;
then the details pass (the heading is still the Industries one).

## [x] AI Employees detail: the avatar’s wait wave and green sweep (16 Oct 2026)

Will: "when the things are yellow, i want the employee symbol to be sort of
loading with the yellow ... the yellow colour ripples through the symbol and
then the green ripples through", then "no the amber shouldnt stay, only the
green". `components/runs/employees.js` Avatar: in wait mode a wave of amber
passes diagonally through the lit dots (50ms a diagonal) and fades back to
ink, looping every 1.7 seconds while the job waits on a person; in done mode
green sweeps through once with the same timing and stays on every dot it
reaches. Scan mode (dots lighting one by one at work) unchanged. The same
avatar is used by the hero board, the one-job stories and the Operating
Systems screens, so they all behave the same. Checked in the browser by
sampling the scene avatar’s dot colours every 400ms: amber rises to all 19
lit dots and falls to none as the wave passes, then green takes over mid-sweep
(11 amber, 8 green) and all 19 stay green. Lint clean, no errors.

## [x] AI Employees: pacing (16 Oct 2026)

Will: "ok these operating systems look good and those graphics look good. for
the AI employees section, we didnt really go through it all properly did we.
im thinking for the AI employee stuff as well, each item that appears should
appear a bit slower, so the motion seems a bit more smoother". Done in
`EmployeesSection.js`: the scene’s step 650ms to 850ms, every entrance 0.3s to
0.6s on the site’s soft ease, the card interval 900ms to 1050ms, the employee
switch and the cursor 0.5s to 0.65s. Lint clean, plays without errors.

## [~] AI Employees details, 1 of 5: the heading (options 16 Oct 2026)

The section had its motion level (13 Oct) and the scroll scene (14 Oct) but
no details pass. Five details, each three ways on the real scene: the heading,
the left list, the card, the close, the phone cards. Board:
`design-pass-site-2026-10-16-emp-heading.png`, from
`design-pass-site-2026-10-16-emp-heading.py` (the h2 swapped in the page at
1440x900 with Gus’s day finished). Today "One job each. A person approves
what goes out."; 1 "Named, one job each, live in 14 days." (ties the section
to the ladder’s second rung; recommended); 2 "They do the job. Your team says
yes."; 3 "Six AI employees, one job each, every day."
Will’s pick (16 Oct 2026): "i think i like 2". The heading is "They do the job.
Your team says yes."

## [~] AI Employees details, 2 of 5: the left list (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-emp-list.png`, from
`design-pass-site-2026-10-16-emp-list.py` (the six rows rewritten in the page
on the real scene with the picked heading in place). Today: name and job
(Gus · Recoveries). 1: name and job with the industry at the right in small
mono type, so a visitor finds their industry in the list before the screen
tells them (recommended). 2: name and job with the employee’s one-line job
under it, taller rows, the list reads without the screen. 3: the scoreboard,
each row ending in what that employee has done this month, the figure the
card counts to.
Will’s pick (16 Oct 2026): "3 for the list". Built: each row ends in the
counter the card shows, dollars where the label says so (`countText`).

## [x] AI Employees detail: the avatar wave, made continuous (16 Oct 2026)

Will on the first version: "the switch between the amber and the green, the
final one appears a bit fast, and the second amber pass is a bit abrupt", then
"the transitions isnt entirely smooth". The cause was structural: each dot ran
its own keyframe loop with a rest between passes, so the band stopped and
restarted and the whole grid flooded amber, and on approval each dot froze
until its turn. Rewritten in `employees.js`: one phase value drives a single
amber pulse that travels diagonally and never restarts (1.8s a crossing,
entering from the top-left corner), and a second value moves the green front
across in 1.2s while the band keeps moving underneath; every dot’s colour is a
function of the two. Checked by sampling the scene avatar every 150ms: the
amber mass rises and falls as a smooth curve with no jumps, and the green
takes the dots over four samples while the amber fades. Lint clean.

## [x] AI Employees: the pulse kept at 1.2s, two faults fixed (16 Oct 2026)

Will: "keep" on the 1.2s amber pulse. Two faults he saw: "on the green pass,
theres yellow towards the end", because the amber band kept travelling under
the green front; now a third value, the band’s strength, fades to zero in
0.45s as the front starts, so the pass is green only (sampled: amber 0 for the
whole crossing). And "the card increasing in size takes away from the feel":
the feed area was 190px against 202px for three rows, so the card grew 7px as
the third line landed; the feed is now a fixed 210px on the scene card and
160px on the phone card (sampled: the scene card holds 408px through the
play).

## [~] AI Employees details, 3 of 5: the card (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-emp-card.png`, from
`design-pass-site-2026-10-16-emp-card.py` (the card’s markup edited in the
page on the real scene with the heading and the scoreboard list in place).
Today: the bar, the avatar, the name and the one-line job, three lines each
with a state line, Approve on the one that needed a person. 1: each line
carries its time at the right in mono, so the day reads as a day and the gap
to the person’s yes is visible (recommended). 2: the scoreboard’s figure on
the card at the top right, counting up as the lines land. 3: the wait line
opens into the approval card the Operating Systems screens use (the feed
would need to grow for it).
Will’s pick (16 Oct 2026): "1 and the card feels good now". Built: each line
carries its time at the right in mono on the scene card and the phone card
(`times` on each employee).

## [~] AI Employees details, 4 of 5: the close (options 16 Oct 2026)

Every other section closes on a link; this one ends on the card. Board:
`design-pass-site-2026-10-16-emp-close.png`, from
`design-pass-site-2026-10-16-emp-close.py` (drawn on the scene with the
heading, the scoreboard list and the timestamped card in place). Today: no
close. 1: a line under the list, "Your first one is $3,500, live in 14 days",
to the pilot page (the rung this section sells; recommended). 2: a line under
the list, "All six, and what each one does", to the AI Employees page that
replaces What gets built in the nav (/services stands in until it exists).
3: the card’s bar carries "See the Property page", so the close moves with
the scroll and the list carries no link.
Will’s pick (16 Oct 2026): "1". Built: the rung line under the list on the
scene and under the cards on phones, to /pilot (`Close`).

## [~] AI Employees details, 5 of 5: the phone cards (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-emp-phone.png`, from
`design-pass-site-2026-10-16-emp-phone.py` (the phone layout at 375 with every
card walked into view so each shows its finished day, then the markup edited
per option). Today: six cards in one column, each the avatar, name, job and
industry, the month’s figure, the one-line job and the three timed lines;
most of a screen each. 1: one at a time, the six avatars in a strip with the
active one lit and one card under them, a tap or swipe bringing the next, a
sixth of the height (recommended). 2: the scoreboard opened, the laptop
list’s six rows with the first opened into its three lines. 3: a row of
cards at most of the width with the next one’s edge showing.
Will’s pick (16 Oct 2026): "1". Built as `Phone` in EmployeesSection.js: the
six avatars in a strip (28px, the active one lit), one card under them keyed
by employee so it plays on each switch, a tap on an avatar or a swipe on the
card moving through the six, "n of 6 · swipe" at the right, the rung close
under it. The six-card grid stays for laptops with reduced motion. Found while
building: the strip overflowed 375 with the longer hint; tightened. With that
the AI Employees section’s five details are done.

## [~] Products: Herbert Reach three ways (options 16 Oct 2026)

Will: "products". The section from the 14 Oct settlement: Herbert AI is the
company and its software carries its own name (the Wispr AI and Wispr Flow
pattern); first the marketing engine under the placeholder "Herbert Reach",
early access rather than a paywall until it has numbers from Herbert AI’s own
ads (code/marketing-engine/PROJECT.md, open decisions). Board:
`design-pass-site-2026-10-16-products.png`, from
`design-pass-site-2026-10-16-products.py`; running at `/lab/products`
(`src/app/components/lab/ProductsOptions.js`). Today: no section, Operating
Systems runs straight into the founder note. 1 its own band: the one dark
section on the page, "by Herbert AI" over the product name as the heading, the
engine’s line and three facts, the early-access pill and why, the dashboard
playing beside it (recommended: the product reads as its own brand, and the
band breaks the run of paper sections before the founder). 2 screen and words:
layout A on paper under "Software we build once, and run ourselves first."
3 the shelf: the engine as the one product on a shelf beside a dashed card
saying the operating systems become products once each has run in three to
five businesses. The dashboard is the one built for The Work on 13 Oct; the
copy reuses the engine page’s lines and claims no results. The link goes to
the engine’s example page for now. Found while drawing: on the dark band the
dashboard inherited white text; it now sets its own ink. Awaiting Will’s pick.

## [~] Operating Systems details, 1 of 5: the heading (options 16 Oct 2026)

Will: "what about the operating systems section? have u skipped past that". It
had: the section was built and approved on 15 Oct but its details pass never
ran (the AI Employees details and then Products went first). Five details,
each three ways on the real section: the heading, the list, the line under the
screen, the close, the phone layout (at 375 the 1184-wide screen scales to
about a quarter and is hard to read). Board:
`design-pass-site-2026-10-16-os-heading.png`, from
`design-pass-site-2026-10-16-os-heading.py` (the h2 swapped on the homepage at
1440 with Property active). Today "Built for the office you actually run."
(the Industries heading, kept); 1 "The whole office, on one screen." (what it
is at this rung’s scale; recommended); 2 "Every job runs. You make the one
call." (what each screen shows); 3 "Your software stays. The work between it
runs itself." (the value model’s position, nothing named).
Will’s pick (16 Oct 2026): "1". The heading is "The whole office, on one
screen."

## [~] Operating Systems details, 2 of 5: the list (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-os-list.png`, from
`design-pass-site-2026-10-16-os-list.py` (the five rows rewritten on the
homepage with the picked heading in place). Today: the industry small, the
system’s name big. 1: the same with the value model’s headline figure under
each in small muted type (about 17 to 37 hours a week back; every quote
request answered within a minute; $43,000 to $89,000 a year kept or won; 3 to
5 cancelled slots filled a week; 420 to 580 staff hours a year) and one foot
line saying they are example figures (recommended: the list carries the value
before a screen is clicked). 2: the jobs that run by themselves in place of the
system’s name (repairs, late rent, renewals, enquiries). 3: the industry big
and the system’s name small, tighter rows.
Will’s pick (16 Oct 2026): "i like the industry first, with the what runs by
itself underneath". Built: the industry at 22px with its Built tag, the jobs
that run by themselves under it at 14px (`jobs` on each screen), rows at py-3;
the system’s name stays under the screen.

## [~] Operating Systems details, 3 of 5: the line under the screen (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-os-line.png`, from
`design-pass-site-2026-10-16-os-line.py` (the caption edited on the homepage
with the heading and the industry-first list in place). Today: the value
model’s full sentence, three lines, "Example figures for an example business."
on the end. 1: the figure as the sentence, one line ("About 17 to 37 hours of
office work a week back, for an agency of ten with 400 rentals. Example
figures."; recommended). 2: three ruled facts the way How It Works does it.
3: no line, the system’s name and the link only, since the list now says what
runs by itself.
Will’s pick (16 Oct 2026): "1 - and with those figures we have in the
sentence, it seems as if we have teeth in the game as well? where does the
example figures actually come from. we need to be weary of how we are selling
ourselves as well, if we say something like example figures, then maybe
someone may read that and then not be interested". Answered: the figures are
the quantify model’s estimates for a stated reference business (the 13 Oct
research’s hours, Seek and award rates, Easy Weddings, HBR and ATO data where
it exists), not client results; the only measured figure in the model is the
brokerage reader’s cost per document set. Built: `short` per screen, the
headline figure as one sentence naming the business it is worked for, and the
tag "Yours come out of the audit." in place of "Example figures for an example
business." The named business and the audit line make it a worked example;
"about" and the ranges stay; nothing reads as a result Herbert AI achieved.

## [~] Operating Systems details, 4 of 5: the close (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-os-close.png`, from
`design-pass-site-2026-10-16-os-close.py` (the links edited on the homepage
with the heading, the industry-first list and the one-sentence line in
place). Today: one link per screen beside its name (Built, open the dashboard;
see the Trades page) and nothing for the section. 1: a line under the list,
"Your AI operating system, from $25,000, scoped after the audit", to the
pricing page, the per-screen links staying (recommended: says what this costs
where AI Employees says what that costs). 2: the tag "Yours come out of the
audit" becomes the link to the audit booking. 3: the rung line under the list
and the per-screen links removed, one way out.
Will’s pick (16 Oct 2026): "3 for the close. i dont think we should have the
built thing for the industry as well, considering i havent actually built
much, it indicates a weak position". Built: the rung line under the list to
/pricing, inside the list column so it adds no height; the per-screen links
gone; the Built tag gone from the list and the caption (the open link to the
dashboard moves to the Property page). Section 770px at 1440x900, 758px at
1280x800.

## [~] Operating Systems: the title under the screen (options 16 Oct 2026)

Will: "i dont like how the title for each industry of what that board is
presents. eg 'An operations hub for a property agency' doesnt really present
well". Board: `design-pass-site-2026-10-16-os-title.png`, from
`design-pass-site-2026-10-16-os-title.py`. Today: the system described as a
thing. 1: named like the rung, "Property OS" (the two words the long-run plan
already uses; recommended). 2: what the screen is, "The agency’s Monday
page". 3: no title, the industry label and the line carry it. Awaiting
Will’s pick (16 Oct 2026): "1 for the title", then "idk about the name
'industry' OS though, but im stuck for a better idea". Built as Property OS,
Trades OS, Hospitality OS, Health OS, Finance OS for now (`system`; the
described system stays as `desc` for the industry pages); a names board
follows.

## [~] Operating Systems details, 5 of 5: the phone layout (options 16 Oct 2026)

Board: `design-pass-site-2026-10-16-os-phone.png`, from
`design-pass-site-2026-10-16-os-phone.py` (the section at 375 with everything
as built, the markup edited per option). Today: the laptop layout stacked,
the 1184-wide screen scaled to a quarter and unreadable. 1: the industries as
a scrolling row of pills under the heading, the screen under them. 2: the
pills, then the screen cropped to the owner’s one decision (the approval card
and the team) at a readable size, with "the one decision on the owner’s
phone; the whole office is on the laptop" under it (recommended). 3: no screen
on phones, the active row opening into its title and line. Awaiting Will’s
pick.

## [~] Operating Systems: the system’s name three ways (options 16 Oct 2026)

Will on "Property OS": "idk about the name 'industry' OS though, but im stuck
for a better idea". Board: `design-pass-site-2026-10-16-os-names.png`, from
`design-pass-site-2026-10-16-os-names.py`, the title under the screen only,
shown for Property. Today "Property OS" (short and owned; OS is jargon and
makes it sound like a shelf product when the price line says built and
scoped). 1 "Herbert for Property", the company’s name with the industry, a
name not a description, no jargon, and the pattern scales to the plan where
each system becomes a product beside Herbert Reach (recommended). 2 "The
agency’s office", whose office, matching the heading, different for each
(the trade one is the weakest). 3 "Your AI operating system", the rung said
once under every screen, the industry label above doing the telling.
Will (16 Oct 2026): "i think we need an actual product name", then on Herbert
Run (the recommendation, paired with Reach): "would i say, 'you now have a
Herbert Run', doesnt really sound great", then "Herbert OS ?". That is the
name: a noun you can have, the rung’s own words, and a pair with Herbert
Reach. Built: the title under each screen is "Herbert OS for Property" and so
on. The .com domains checked unregistered for herbertrun, herbertboard,
herbertkeep, herbertbase, herberthub, herbertdesk, herbertengine, herbertcore
and herbertos; .com.au and the business-name and trademark registers are the
pre-ship check, as for Reach.

## [x] Operating Systems: the title stays as the product plus the industry (17 Oct 2026)

Will on "Herbert OS for Property": "but then theres nothing that really
differentiates the industry type?", shown the title alone beside the title
with the industry’s description under it as an edition line; "keep". So the
title is the product and the industry, nothing under it; each version differs
by its screen, the jobs line in the list and the figure under the screen.
Will also: "ur meant to show me all the things in a screenshot", so the
section as built is captured whole, every industry clicked, in
`design-pass-site-2026-10-17-operating-systems-built.png` (from the script of
the same name). The phone-layout pick is still open.

## [x] Operating Systems: the audit tag off the line (17 Oct 2026)

Will: "for the operating systems i dont think i want the 'yours come out of
the audit' to be shown". Removed. The line under the screen is the figure as
one sentence naming the business it is worked for, with nothing after it.
The disclosure stays on the page: every drawn screen already says "Example
figures" in its own small print (Property, Trades, Hospitality, Health,
Finance).

## [~] Operating Systems: the close’s wording, and the phone layout redrawn (options 17 Oct 2026)

Will: "for the link i think i want it to say 'Your Herbert OS' or something
like that, idk lets ideate for that". Board:
`design-pass-site-2026-10-17-os-close-words.png`, from the script of the same
name, the link’s words only. Today "Your AI operating system, from $25,000,
scoped after the audit" to /pricing. 1 "Your Herbert OS, from $25,000" to
/pricing, the name and the price, the same shape as the AI Employees close
(recommended). 2 "Build your Herbert OS" to the audit booking. 3 "What would
your Herbert OS cost?" to /pricing.
Will also: "u havent shown me the phone layout options". The 16 Oct board had
gone out bundled with the names board and was drawn before the title and line
changes; redrawn on the section as it now stands:
`design-pass-site-2026-10-17-os-phone.png`. Today the laptop layout stacked;
1 pills then the screen; 2 pills then the screen cropped to the owner’s one
decision (recommended); 3 no screen, the active row opening into its title and
line.
Will (17 Oct 2026): "3, i like 2, but its cropped the employees", then "we
should almost have like a mobile version of the OS an owner can use it from".
Built: the close reads "What would your Herbert OS cost?" to /pricing. On
phones the section shows the industries as pills and, under them, the phone
version of that industry’s Herbert OS (`components/runs/os/mobile.js`): the
day’s numbers, the one thing waiting on the owner, and what was done for them,
the whole team visible, playing once on a tap (the approval goes amber to
green and its outcome lands at the top), "Example figures" in its own small
print. The laptop keeps the full screen and the industry list. Found while
building: the section was missing a React import (a 500 on the homepage until
fixed; lint does not check undefined names here), and the pill row widened the
grid column at 375 until the column got `min-w-0`. Checked at 1440, 1280, 375
and 320 in both motion modes with every tab played: no overflow, no errors.
Sheet: `design-pass-site-2026-10-17-os-mobile.png`, which also carries an
option: the phone version over the laptop screen’s corner
(`phoneOnDesktop`, lab only).
Will (17 Oct 2026): "phones only, and get rid of the example figures thing".
The laptop-phone option and its prop are removed; the phone version shows on
phones only. Every "Example figures" label is gone: the phone version’s
footer and the small print in all five laptop screens. What keeps the
figures honest now: each screen’s bar names it an example business, each
sentence under the screen names the business it is worked for, "about" and
the ranges stay, and the value model is the grounds. Checked: no label found
on any industry at 1440 or 375, no overflow, no errors. Sheet:
`design-pass-site-2026-10-17-os-final.png`. With this the Operating Systems
details are done.

## [~] Products, redrawn (options 17 Oct 2026)

Will: "show me the options". The 16 Oct board predated the Herbert OS name, so
redrawn on the current page: `design-pass-site-2026-10-17-products.png`, from
the script of the same name, today and each option at 1440 with the phone
beside it. 1 its own band (recommended) and 2 screen and words unchanged. 3
the shelf now reads "The Herbert products." with Herbert Reach (early access)
beside Herbert OS (from $25,000, its five industries, "What would your Herbert
OS cost?"), in place of the dashed "later" card. Seen on the board: on phones
the dashboard shrinks the way the Operating Systems screens did, so whichever
option lands gets a phone treatment.
Will’s pick (17 Oct 2026): "1 - the its own band looks cool, it gives a
distinctive premium feel".

## [x] Products built: its own band (17 Oct 2026)

`components/runs/ProductsSection.js` on the homepage between Operating Systems
and the founder note: the dark band from option 1, the marketing dashboard
playing once in view on a laptop, and on a phone `components/runs/ReachMobile.js`,
Herbert Reach as the owner runs it from their phone (the month’s numbers, the
Meta campaign waiting on them, what the engine did; the approval goes amber to
green and an enquiry lands at the top). The phone body and scaler are shared
with Herbert OS (`PhoneFrame`, `PhoneScaled` in `os/mobile.js`); the frame gets a
faint edge on the dark band. The link "See Herbert Reach" goes to the engine’s
example page for now. Checked at 1440, 1280, 375 and 320 in both motion modes:
no overflow, no errors; 200px of the next section shows at 1440x900, 167px at
1280x800. Sheet: `design-pass-site-2026-10-17-products-built.png` (the band at
laptop and phone, then the band in the page). Next: Who Builds It, still the
May register.

## [~] Products details, 1 of 5: the line under the name (options 17 Oct 2026)

Will: "details pass ? why do u keep skipping that". The same skip as
Operating Systems: "built" was treated as done. The method is pick, build,
details pass, then the next section; saved as a standing rule in memory
(site-rebuild-details-pass-every-section). Five details for the band: the
line under the name, the facts, the early-access note, the close, the phone
layout. Fixed directly as a bug, not a pick: the dashboard inside the band
called itself "Marketing engine" under a "Herbert Reach" heading; it now takes
the name (`EngineDashboard name=`), the /work example page unchanged. Board:
`design-pass-site-2026-10-17-products-line.png`. Today the engine page’s
sentence, three lines; 1 "Ads that run themselves. You approve anything new."
(recommended); 2 "Your Google ads written, tested and paused against what they
bring in."; 3 "The ad engine Herbert AI runs its own marketing on." Awaiting
Will’s pick.

## [~] Products, facts first: what Herbert Reach is (17 Oct 2026)

Will, on the line board: "i think we need to start with defining what your
idea of Herbert Reach is first". The roadmap’s step 1, skipped: the band was
drawn and its copy drafted with no settled definition. Draft definition, from
code/marketing-engine/PROJECT.md, BUILD-PLAN.md and the other session’s
research of 16 and 17 Oct (marketing-tools-2026-10-16.md,
cpl-strategies-2026-10-17.md and its actual-setup note), awaiting Will:

- One line: Herbert Reach turns a local service business’s ad budget into
  booked jobs. It sets up and runs the Google and Meta ads, answers every lead
  within a minute, and shows spend against booked jobs, with the owner
  approving anything new.
- For: owner-operated local service businesses, 3 to 20 staff, A$700 to A$3k
  a month on ads, no marketer and no agency (PROJECT.md says trades first).
- Three parts: ads (four questions in, campaigns built in the cheapest-lead
  setup, every ad approved, a weekly optimiser within guardrails); leads (a
  reply within a minute by text, email or call, a follow-up that stops on a
  reply, missed-call text-back, the booking written in); proof (spend, leads,
  booked jobs and revenue per campaign).
- Why it holds up: the platforms now own targeting and bidding and give ad
  generation away; what stays worth paying for is the lead side and the proof.
- Sold as: early access until it has real numbers from Herbert AI’s own ads,
  then a tiered subscription positioned against agencies (unpriced until the
  M1 pricing gate).
- Today: the machinery is built; nothing is serving (Meta v2 waits on the
  founder photo, Google paused since 18 Sep), so there are no numbers yet.

What it changes for the band: the facts list covers only the ads part; the
lead half and the proof, the parts the research says hold their value, are
missing. And "it runs Herbert AI’s own ads first" is only true once the Meta
campaign is live.

Will (17 Oct 2026): "ok im editing what Herbert Reach is in another session.
but pretty much, its for any and all industries, and its meant to serve as the
one stop shop for digital marketing for a business, where the premise is they
enter their business name, and then there is an AI agent that gathers all the
information about their business and industry, and then it is an optimised
intelligent digital marketing analytics dashboard, where all the actual
marketing and completely automated and optimised by a digital marketing agent
on the backend that determines and does the best practices on ensuring that
business has the best marketing they can get, while also being the cheapest
possible. i assume theres multiple agents on the backend that interact with
eachother or something, and theres different types of information each agent
uses to do its job". So the draft above is superseded by his definition, which
the other session is writing up. The band’s line, facts and visual wait for
that write-up; the visual should show the arc he describes (a business name
in, the research, the marketing running, the dashboard).

## [x] Products, facts: Herbert Reach defined (19 Oct 2026)

Will: "reach is defined". The definition is
`code/marketing-engine/docs/REACH-DEFINITION.md` (settled 17 Oct 2026): a small
business’s whole marketing department; the owner types the business name, AI
employees (researcher, strategist, creative, one per channel, lead, analyst)
research the business, decide and run the marketing on every channel it should
run on, answer every lead until it is a booked job, optimise cost per booked
job, and show it on one screen; any industry, 3 to 20 staff; the owner approves
two things only, a new ad or post and any spend increase; early access until
Herbert AI’s own ads have numbers. The name is settled (registers clear; use
"Herbert Reach" in full). What it changes in the band: the line, the facts and
the visual all describe an ad tool; they get redrawn. Details, now six: the
line, the facts, the visual (the arc from a business name to the dashboard),
the early-access note, the close, the phone layout.

## [~] Products details, 1 of 6: the line, from the definition (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-products-line.png`, from the script of the
same name, the band at 1440 with the top of the phone layout beside it. Today
"Ads that run themselves against real results: written, tested and paused by
the system, with anything new held for you to approve." (an ad tool, written
before the definition). 1 "Your whole marketing department. You approve what
goes out." (the definition’s one line in two halves; recommended). 2 "Type in
your business name. Herbert Reach does the marketing." 3 "A marketing
department of AI employees, on one screen."
Will (19 Oct 2026): "maybe, 'Your whole marketing department at the click of a
button'". Built as the line. It drops the approval rule, so the rule moves into
the facts (detail 2). The facts
and the dashboard are still the ads-only ones; details 2 and 3.

## [~] Products details, 2 of 6: the facts (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-products-facts.png`, with Will’s line in
place, laptop and the top of the phone. Today the three ads-only facts. 1 What
it does: "Learns your business from its name", "Runs your ads and posts, and
answers every lead within a minute", "Shows what you spent against the jobs it
booked", "You approve every new ad and any increase in spend" (recommended;
carries the approval rule the line dropped). 2 The team: Researcher,
Strategist, Creative, Lead employee, Analyst, one line each, the approval left
to the early-access note. 3 The first ten minutes: the account walkthrough as
four numbered steps. Will (19 Oct 2026): "uhh idk about any of these, they dont read that catchy. i
was thinking spruce up the energy/catchiness of the words". None picked.

## [~] Products details, 2 of 6, round 2: the facts with more energy (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-products-facts-r2.png`, from the script of
the same name, same band and line, only the ruled list changed. Every claim
kept inside the definition: landing pages dropped (not built yet), no results
promised, the approval rule in every option. 1 Five verbs, the verb in bold:
"Learns your business from its name", "Runs your ads and posts, and keeps
testing new ones", "Answers every lead inside a minute", "Shows every dollar
against the jobs it booked", "Asks you before any new ad or extra spend"
(recommended). 2 The department, a roster with the role in mono: Researcher
"Knows your business from its name", Strategist "Puts the budget where jobs are
cheapest", Creative "Makes ads that don’t look like everyone else’s", Lead
employee "Answers every enquiry inside a minute", Analyst "Cuts what wastes
money, backs what books jobs", You "Say yes to every new ad and any extra
spend". 3 Short lines, five sentences with full stops: "Type your business
name. Meet your marketing team.", "Ads and posts made, run and tested for
you.", "Every lead answered inside a minute.", "Every dollar tracked against
the jobs it books.", "Nothing new goes live without your yes." Will (19 Oct
2026): "none of these are grabbing my attention still. u need to figure out
how u can learn what is catchy ad copy". None picked.

## [~] Products details, 2 of 6, round 3: the facts by the catchy-copy method (options 19 Oct 2026)

Before drawing again, the method: research in the files repo,
`product/research/markdown/catchy-copy-2026-10-19/` (craft.md, the copywriting
sources; swipe.md, 250 real lines from 39 product sites and 28 award-winning
ad lines; science.md, the memorability studies; method.md, the method). The
causes it found: the writing-style Marketing rules were made for paragraphs
and rule out the devices short lines run on; Claude’s recommendations have
favoured precision where Will picks rhythm and one claim (the AI Employees
heading, the Operating Systems close, the Products line); and round 2's verb
plus noun rows are the commonest and least memorable feature-row shape.

Two sheets. `design-pass-site-2026-10-19-products-line-test.png`: 30 lines
that passed the gates (true today or flagged, no result promised, no ad
platform named, since Meta still waits on app review), scored out of 5 on
picture, prove, only us (Harry Dry's three questions), device, and Will's
shape, for Will to mark. `design-pass-site-2026-10-19-products-facts-r3.png`:
three lists on the band. 1 One-liners, set bigger and white: "Type your name.
Meet your marketing team.", "Marketing that picks up the phone.", "Benches
the ads that don’t book jobs.", "See what each job cost to win.", "Asks before it
spends a cent more." (recommended, the best scorers that each say a
different thing). 2 Heading and proof, the shape the best product lists use:
"One name to start.", "Marketing that picks up the phone.", "Benches the ads
that don’t pay.", "Asks before it spends a cent more.", each with one plain
sentence under it. 3 Two beats, the shape of Will's own picks: "Type your
name. Meet your marketing team.", "Busy? It’s already called them back.", "Bad
ads benched. Good ones fed.", "Every dollar spent, next to every job
booked.", "New ads wait for your yes. So does more spend." (a question row swapped out after the memorability studies leaned against questions as rows; "Busy?" stays, flagged, to test Will’s taste against them). Claims to clear in phase 6:
the start rows are true once the researcher is built (third in the build
order), and the optimiser benches on cost per enquiry until booked-job
feedback is built. Will (19 Oct 2026), after asking for a recommendation that does not repeat
itself: "i like the writes ads, runs ads, answers leads, books jobs, each as
its own line? and we could have a type your name at the start as well? sort
of telling a story of what the product does", then "what do u think of that?
maybe can u show me what that story looks like, and then what ur
recommendation looks like".

## [~] Products details, 2 of 6, round 4: the story (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-products-facts-r4.png`, from the script of
the same name, each row its own line with a mono step number. 1 Will’s story:
"Type your name.", "Writes ads.", "Runs ads.", "Answers leads.", "Books
jobs." 2 the same with "You approve." after "Writes ads.", the owner’s two
steps a shade softer (recommended: the band otherwise carries no approval
rule, and the site promises a person approves what goes out). 3 round 3’s
one-liners for comparison. Will (19 Oct 2026): "i think i like 1".

## [x] Products details, 2 of 6: the facts are Will’s story (19 Oct 2026)

Built: `STORY` in `components/runs/ProductsSection.js`, an ordered list of
five rows, each a mono step number (hidden from screen readers, the list is an
`ol`) and the step at 20px semibold white: "Type your name.", "Writes ads.",
"Runs ads.", "Answers leads.", "Books jobs." The approval rule is no longer on
the band (the phone version keeps "You approve every new ad"); Will chose the
story without it. Verified at 1440, 1280, 375 and 320, motion on and off: no
row wraps, no horizontal overflow, no console or page errors; the band is
807px at 1440x900 and 740px at 1280x800, so the next section still shows.
As built: `assets-2026-10-19/products-story-built-1440.png` and `-375.png`.
Claim to clear in phase 6: "Type your name." is true once the researcher is
built. Next: detail 3 of 6, the visual.

## [~] Products details, 3 of 6: the visual (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-products-visual.png`, from the script of
the same name, static mock-ups swapped into the band’s laptop frame at 1440
with the story’s matching row lit. Today: the ads-only dashboard, which shows
step 3 and part of 4 and nothing of 1, 2 or 5. 1 The story plays: one screen
per step, the list row lighting with it (the name and what the researcher
found; the first ads with one waiting on the owner in amber; the ads running
with a budget move; an enquiry called back and booked; the week of booked
jobs with cost per job), drawn on step 4 with all five in a strip
(recommended: every step visible, and the approval kept on screen in step 2).
2 One dashboard matched to the story: a tile per step from 2 to 5 and a
leads table, the lit row’s tile outlined. 3 The day’s feed: one day in story
order with the day’s numbers, closest to the Herbert OS screens above it.
Every figure belongs to Dave’s Plumbing, an example business; Google is the
only platform shown while Meta waits on app review. The phone version is
detail 6. Awaiting Will’s pick.

Will (19 Oct 2026), on the board: "i like todays visual i think, what do u
think". Recommended keeping it with three fixes (the landing page entry, the
Meta rows, cost per enquiry), then Will: "why doesnt Herbert Reach build
landing pages yet. we arent selling what we have built yet, we're selling the
full product. and we dont have to commit this products page yet, but lets
build it up".

## [x] Products details, 3 of 6: the visual is today’s layout, built up to the full product (19 Oct 2026)

Decision: the Products band sells Herbert Reach as defined
(code/marketing-engine/docs/REACH-DEFINITION.md), not only what is built; the
early-access note covers the gap and no result is promised. So landing pages
and Meta stay, and the claims flagged earlier against the build ("Type your
name.", benching on booked jobs) are clear. Built:
`components/runs/ReachDashboard.js`, today’s layout carrying the whole
department: tiles for spend across every channel, enquiries (every one called
back), jobs booked and cost per job; a chart of spend and booked jobs; a
channels table (Google ads, Meta ads, Google Business Profile, social posts,
email to past customers) with enquiries, jobs and cost per job; and the
morning as the AI employees (Researcher, Analyst, Creative with the new ad and
landing page held for the owner then approved, Social, Reviews, Leads with an
enquiry called back in 48 seconds and booked). Plays once in view; each feed
row carries its status on its time row so the whole dashboard fits the frame
(690px of 740). `EngineDashboard` stays for the /work example page. Verified
at 1440, 1280, 375 and 320, motion on and off: no overflow, no errors. Held back
at first at Will’s word, then committed on his "commit" (19 Oct 2026).
Screens: `assets-2026-10-19/products-reach-dash-1440.png` and `-mid-1440.png`.
Checked on the Vercel preview after the push: the band serves the story and
the full-product dashboard.

## [~] Products details, 4 of 6: the early-access note (options 19 Oct 2026)

By the Lines register (writing-style `references/lines.md`). Line test:
`design-pass-site-2026-10-19-products-note-test.png`, 24 lines that passed the
gates (true of Herbert Reach as defined, no result promised, no scarcity the
plan does not have), scored out of 5. Options:
`design-pass-site-2026-10-19-products-note.png`, the pill kept and only its
sentence changed. Today "It runs Herbert AI’s own ads first, and opens up once it
has the numbers to show for it." 1 "It spends Herbert AI’s money before it spends
yours." (recommended: the skin in the game Will named on the Operating Systems
figures, as a mirror) 2 "Herbert AI hired it first." 3 "Herbert AI is customer
one. Ask to be next.", the last three words a link to the audit (overlaps the
close, detail 5). Awaiting Will’s pick.
Will (19 Oct 2026), asking what the line is about, then: "i think we just
remove that, and the early access note. and instead of the see Herbert Reach,
we have a still in development, or in alpha phase, or something".

## [x] Products details, 4 and 5 of 6: no note, no link, a status label (19 Oct 2026)

Built: the early-access note and both "See Herbert Reach" links are gone from
`ProductsSection.js`; in their place, under the story, a mono pill with a grey
dot (grey is not live yet on this site) reading "In development" (`STATUS`).
Board: `design-pass-site-2026-10-19-products-status.png`, the built label beside
"Alpha" (software talk a plumber may not read) and "Coming soon" (promises
timing nobody has set), each swapped in the page. Verified at 1440, 1280, 375
and 320, motion on and off: no links or note left in the band, no overflow, no
errors; the band is 754px at 1440x900 and 687px at 1280x800. Charter section
5 updated (the name settled, sold as the full product, In development, no link
out until it opens). The band has no way out now; the page’s one action stays
the audit. Next: detail 6 of 6, the phone layout.
Will (19 Oct 2026): "keep".

## [~] Products details, 6 of 6: the phone layout (options 19 Oct 2026)

The phone version of Herbert Reach (`components/runs/ReachMobile.js`) was the
ads-only one (cost per enquiry, a Meta campaign card, a daily audit feed). It
is rebuilt as the full product to match `ReachDashboard`: spend across every
channel, jobs booked, cost per job; the Creative’s new ad and landing page
waiting on the owner, then approved; a hot water enquiry called back in 48
seconds and booked landing at the top, over the Analyst, Social and Reviews.
Committed with the board because options 1 and 3 both use it and the old
content was wrong for the full product. Board:
`design-pass-site-2026-10-19-products-phone.png`, the whole band at 375. Today
(captured before the rebuild). 1 the story then the rebuilt phone version
(recommended). 2 no phone version, the story alone (712px against 1385px). 3 the
phone version straight under the line, the story after it. All three checked at
375 and 320: nothing clipped inside the phone, no overflow, no errors. Awaiting
Will’s pick.
Will (19 Oct 2026): "1". Already built (bc3eb75): the story, then the
full-product phone version. Products is done: line, facts, visual, the note
and the link (In development in their place) and the phone layout.

## [~] Who Builds It, facts and options (19 Oct 2026)

Facts first. The 16 Sep decisions (`product/research/markdown/herbert-ai-identity-and-website-2026-09-16-decisions.md`)
put name, photo and first-person voice on the home founder note; the charter,
written after it on 22 Sep, says “A founder photo on About only”; no photo of
Will is on file (`FOUNDER_PHOTO` is null in page.js, a “W” tile stands in). The
section is the last one still in the May register (cream, the old display
font). Board: `design-pass-site-2026-10-19-founder.png`, the section replaced
in the page at 1440 and 375, Will’s first-person line kept as it stands. Today.
1 The note, set plain: the line large on the paper ground, the label and a link
to About, no photo, by the charter (recommended). 2 Name and photo: a portrait
slot beside the line, the 16 Sep decision, needing a real photo. 3 A signed
note: a heading (“One person builds it.”), the line as a paragraph with one more
sentence, and a sign-off (name, Founder, Adelaide, the email). Awaiting Will’s
pick.
Will (19 Oct 2026): "1".

## [x] Who Builds It built: the note, set plain (19 Oct 2026)

`FounderNote` in `src/app/page.js` rebuilt for the charter: the paper ground,
the label "Who Builds It", Will’s first-person line at clamp(26px, 3vw, 42px)
semibold, and "More about Will" to /about. No photo (the charter keeps it to
About), so `FOUNDER_PHOTO` and the "W" tile are gone, with the now unused
RevealOnScroll and Eyebrow imports. No motion. Verified at 1440, 1280, 375 and
320, motion on and off: no overflow, no errors; the section is 441px at
1440x900 and 428px at 1280x800, so the closing section shows under it. As
built: `assets-2026-10-19/founder-built-1440.png` and `-375.png`. Details:
1 the words, 2 the close, 3 the phone layout.

## [~] Who Builds It details, 1 of 3: the words (options 19 Oct 2026)

By the Lines register. Line test: `design-pass-site-2026-10-19-founder-words-test.png`,
16 lines that passed the gates (true, Will’s name kept, nothing that makes one
person read small, the weak position Will flagged on the Operating Systems
tags), scored out of 5. Options: `design-pass-site-2026-10-19-founder-words.png`,
only the line changed, the name on its own line. Today the 24-word line. 1
"I’m Will Herbert. I audit it. I build it. I answer for it." (recommended: the
three-verb story shape Will picked for Products, ending on accountability) 2
"I’m Will Herbert. You talk to the person who builds it." 3 "I’m Will Herbert.
The one who builds it is the one you call." Awaiting Will’s pick.
Will (19 Oct 2026): "i feel like the who builds it is a bit cheesey? idk".
Assessed: the label is plain, the cheese is the first-person pitch in a page
where Herbert AI speaks in the third person, made worse by the slogan devices
in the three options. Offered 1 keep the fact and drop the pitch, or 2 cut the
section from home. Will: "1".

## [~] Who Builds It details, 1 of 3, round 2: said flat (options 19 Oct 2026)

Board: `design-pass-site-2026-10-19-founder-flat.png`. The label becomes
"Founder" and the line a plain third-person fact: "Herbert AI is Will Herbert,
in Adelaide. He builds every system, and you deal with him from the audit to
the day it goes live." Today; 1 at today’s size (recommended); 2 quieter, at
body size in grey. Awaiting Will’s pick.
Will (19 Oct 2026): "1 - i think we do Herbert AI was founded by Will Herbert,
based in Adelaide. idk if we need the 'he builds every system' part, what do u
think". Recommended dropping "builds every system" (reads small, goes stale
with a first hire) and keeping the no hand-off promise. Will: "you deal with
him from the audit to the day it goes live reads as if its a pain point".
Offered "works with you", "is with you", or the first sentence alone. Will: "1".

## [x] Who Builds It details, 1 of 3: the words (19 Oct 2026)

Built: the label "Founder" and the line "Herbert AI was founded by Will
Herbert, based in Adelaide. He works with you from the audit to the day it
goes live." at today’s size. Verified at 1440, 1280, 375 and 320, motion on
and off: no overflow, no errors, the link to /about. Charter section 6 updated.
Lesson for the Lines register: "deal with" reads as a chore even when the
promise is good; check verbs for the feeling they carry, not only the fact.

## [~] Who Builds It details, 2 and 3 of 3: the close and the phone (options 19 Oct 2026)

One board, batched: `design-pass-site-2026-10-19-founder-close.png`. The close:
today "More about Will" to /about (recommended: keep, it fits the Founder label
and About holds the photo and the longer story); 2 "Book an audit with Will",
which asks twice in a row with the audit section next; 3 no link. The phone
layout as built at 375 and 320: one column, the line at 26px, nothing cut off,
no overflow (recommended: keep). Awaiting Will’s word on both.
Will (19 Oct 2026): "keep both". Who Builds It is done: built as the note set
plain, the words said flat under Founder, the close and the phone kept.

## [~] Book the Audit, facts and options (19 Oct 2026)

Facts: the one action is the free AI audit (`AUDIT_HREF`, /pilot#book, a form
of name, business, email and phone that sends to Web3Forms, with an
auto-reply promising a call that day to set a time); the audit facts are
`RUNGS[0]`; a sample audit page exists at /pilot/sample-audit. Today is the May
register (the display font, the neon green button), the last of it on the
page. Board: `design-pass-site-2026-10-19-audit.png`, the section replaced in
the page at 1440 and 375, today’s heading kept in all three (its words are a
detail after the pick). 1 The facts as steps: the ink band, the heading left,
the three audit facts as numbered rows right (the Products story form), the
button and a link to the sample audit. 2 One line and the button, on the paper
ground. 3 The form, right here: the heading and the facts left, the booking
form right (recommended: someone who read the whole page books without loading
another; building it moves the /pilot form into one shared component). The
form line says “You get a call to set a time”, what happens, not who (11 Oct
rule). Awaiting Will’s pick.
Will (20 Oct 2026): "3".

## [x] Book the Audit built: the form, right here (20 Oct 2026)

`components/site/AuditForm.js` is now the one booking form: the Web3Forms
endpoint, the hidden fields and auto-reply, `SourceFields` attribution and the
honeypot, with `source` naming the page in the email subject. /pilot#book uses
it with `look="pilot"` and the message box, unchanged: checked against the
live site, the same fields, subject and 959px section. The homepage’s
`FinalCTA` is rebuilt for the charter: the ink band, "Book the Audit", today’s
heading in Geist, the three audit facts from `RUNGS[0]` as numbered rows, and
the form on a paper card (`look="paper"`, four required fields, subject "New
AI audit request · home", "Free. You get a call to set a time."), the contact
line under it. The neon green button is gone from the page. Verified at 1440,
1280, 375 and 320, motion on and off: no overflow, no errors; the section is
570px at 1440. The form was not submitted (it would send a real booking).
Charter section 7 updated. As built: `assets-2026-10-19/audit-built-1440.png`
and `-375.png`. Details: 1 the heading, 2 the facts, 3 the form’s words, 4 the
phone layout.

## [~] Book the Audit details, 1 of 4: the heading (options 20 Oct 2026)

By the Lines register. Line test: `design-pass-site-2026-10-20-audit-heading-test.png`,
14 lines that passed the gates (true of the audit as /pilot describes it, no
result promised, a question allowed as a single close). Options:
`design-pass-site-2026-10-20-audit-heading.png`, only the h2 changed. Today
"Got a job everyone hates doing?" 1 "Your worst jobs, on one page." (recommended:
the written page with the three costliest jobs, made physical) 2 "Book the
audit. Keep the page." 3 "Which job would you hand over first?" Awaiting
Will’s pick.
Will (20 Oct 2026): "i think i like today". The heading stays "Got a job
everyone hates doing?"; logged in writing-style `references/lines.md` (the
owner’s own question beat the deliverable made physical).

## [~] Book the Audit details, 2 of 4: the facts (options 20 Oct 2026)

Board: `design-pass-site-2026-10-20-audit-facts.png`, the rows replaced in the
page. Today the three facts of How It Works’ step 1, word for word, a screen
up the same page. 1 What happens next: "You get a call to set a time.", "45
minutes on how your business runs.", "A written page in two business days.",
"Yours to keep, either way." (recommended; the form’s small print would drop
to "Free." so the call is not said twice). 2 What is on the page: "The three
jobs eating the most hours.", "What each one costs you a year.", "Which one to
hand over first." 3 No list: one line, "45 minutes, a written page back."
Awaiting Will’s pick.
Will (20 Oct 2026): "3", then, mid-build: "i think maybe we do 'Got a job
eating your time and money?' instead".

## [x] Book the Audit details, 1 and 2 of 4: the heading and the facts (20 Oct 2026)

Built: the heading is Will’s own, "Got a job eating your time and money?" (the
question shape he kept, with "eating" from the line test’s fifth line), and
the fact rows are gone for one line, "45 minutes, a written page back." (How It
Works already gives the audit’s facts). Verified at 1440, 1280, 375 and 320,
motion on and off: no overflow, no errors; the section is 569px at 1440. As
built: `assets-2026-10-19/audit-built-1440.png` and `-375.png`. Next: details
3 and 4, the form’s words and the phone layout.

## [~] Book the Audit details, 3 and 4 of 4: the form’s words and the phone (options 20 Oct 2026)

One board, batched: `design-pass-site-2026-10-20-audit-form.png`. The button
and small print: today "Book my free audit" and "Free. You get a call to set a
time."; 1 "Book a free AI audit", the hero’s words, so the one action reads the
same at the top and bottom of the page (recommended); 2 "Book my audit" with
"Free. You get a call the same day."; 3 today’s button with "Free and no
obligation. You get a call the same day." The phone layout as built at 375 and
320: nothing cut off, no overflow (recommended: keep). Awaiting Will’s word.
Will (20 Oct 2026): "1, remove the 'free, you get a call to set a time'".

## [x] Book the Audit details, 3 and 4 of 4 (20 Oct 2026)

Built: the homepage form’s button reads "Book a free AI audit", the hero’s
words, and carries no small print (`AuditForm` look "paper"; /pilot keeps its
own button and note, checked). The phone layout kept as built. Verified at
1440, 1280, 375 and 320, motion on and off: no overflow, no errors; the
section is 535px at 1440. Book the Audit is done, and with it phase 3: all
seven homepage sections have been picked, built and through their details
pass. Next: phase 4, the whole page (rhythm, spacing, transitions, repeated
words, motion level).

## [~] Phase 4, the whole page: findings (20 Oct 2026)

As built: `assets-2026-10-20/home-whole-1440.png` and `home-whole-375.png`
(reduced motion, every section scrolled through first). Measured at 1440x900:

| Section | Ground | Height | Moves |
|---|---|---|---|
| Hero | paper | 824 (+76 header, fills the screen) | yes, the board |
| How It Works | paper | 732 | no |
| AI Employees | paper | 1533 (the scroll scene) | yes |
| Operating Systems | paper | 748 | yes, the screen plays |
| Products | ink | 754 | yes, the dashboard plays |
| Founder | paper | 441 | no |
| Book the Audit | ink | 535 | no |

Findings:
1. Spacing holds: only the hero fills a screen; every other section shows a
   bit of the next (the AI Employees scene is long by design).
2. The ending flickers: four paper sections, then ink, a 441px paper strip,
   and ink again. The short Founder band between two dark bands reads as a
   stripe. Recommended: move Founder up, between Operating Systems and
   Products, so the page runs light then dark: five paper sections, then the
   two ink bands (Products, Book the Audit) to the end, split by a hairline.
   That changes the settled order, so it is Will’s call.
3. "45 minutes, a written page back" appears word for word under the hero’s
   button and again in Book the Audit. Recommended: keep, as a bookend (the
   same promise at the first button and beside the form).
4. Motion: three sections in a row play (AI Employees, Operating Systems,
   Products), then the page goes calm. Each plays once in view and they are
   different kinds of motion. Recommended: keep.
Repeated words counted on the page: "audit" 7, "free" 7, "45 minutes" 3,
"written page" 3, "Adelaide" 3; none read as padding beyond finding 3.
5. The footer is still the May register (cream, the old type), the last of it
   under the homepage, and it sits on every page. Recommended: bring it onto
   the paper ground in Geist, the same columns, as a phase 4 fix.

Finding 2 drawn: `design-pass-site-2026-10-20-page-order.png`, the whole page
at 1440 three ways: today; 1 Founder moved up between Operating Systems and
Products, light then dark (recommended); 2 Founder turned ink, three dark bands
to the end. Awaiting Will’s word on findings 2 to 5.
Will (20 Oct 2026): "i think we have founder at the bottom".

## [x] Phase 4, finding 2: the founder note at the bottom (20 Oct 2026)

Built: the homepage order is Hero, How It Works, AI Employees, Operating
Systems, Products, Book the Audit, Founder. Products and Book the Audit run
dark together with a hairline between them (`border-white/10` on the booking
section), and the founder note closes the page above the footer. Verified at
1440, 1280, 375 and 320, motion on and off: no overflow, no errors. Charter’s
section list renumbered. As built: `assets-2026-10-20/home-end-1440.png` and
`home-whole-1440.png`. New, from the move: the contact line under the form
("Will Herbert · Adelaide · email") now sits straight above the founder note,
which says the same. Findings 3, 4 and 5 (the repeated line, the motion run,
the May footer) still open.
Will (20 Oct 2026): "drop the line, remove the 45 minutes line, keep, fix
footer".

## [~] Phase 4, findings applied (20 Oct 2026)

Built: the contact line under the form is gone (the founder note follows and
the footer has the email); the "45 minutes, a written page back." line under
the booking heading is gone (the hero keeps its own, set on 10 Oct); the motion
run is kept; the footer (`components/Footer.js`) takes the header’s mark and
Geist name in place of the display-font wordmark and its glowing dot, on the
paper ground on the homepage and cream on pages still in the May register,
the way the header does, until phase 7. Verified on the homepage at 1440, 1280,
375 and 320, motion on and off, and on /pilot and /about: no overflow, no
errors. As built: `assets-2026-10-20/home-end-fixed-1440.png`. Open: the footer’s
sentence still says "One builder", the kind of line Will took out of the
founder note; Will’s sign-off on the whole page closes phase 4.
Will (20 Oct 2026): "fix the footer line". The footer reads "Custom software
and AI for small businesses, built in Adelaide. You own what gets built."
For phase 6, words and claims: "One builder" is still in the /about page’s
meta description and in public/llms.txt.
Will (20 Oct 2026), on the preview: "ok first thing is i dont like the hero
graphic increasing in size when theres items added, it makes the page motion
read off", then "and can we have the OS section take up the entire screen",
"same as the Herbert Reach section".

## [x] Phase 4: the hero board holds its height; Operating Systems and Products fill the screen (20 Oct 2026)

The hero board’s body had a 392px minimum but its seven finished rows ran
taller, so each job that landed pushed the page down. `HeroBoard.js` now
renders the finished rows invisibly to hold the height and plays the live rows
over them (`Row`); sampled every half second for 13 seconds at 1440, 1280, 375
and 320, motion on and off, the board and the next section never moved (519px
at 1440). Operating Systems and Products take `lg:min-h-[100svh]` with their
content centred: 900px each at 1440x900, 800px at 1280x800; on phones they
are taller than a screen anyway and are unchanged. This overrides the charter’s
"only the hero fills a screen" for these two sections, at Will’s word; the
charter is updated. No overflow, no errors. Screens:
`assets-2026-10-20/fullscreen-os-1440.png`, `fullscreen-products-1440.png`.
Will (20 Oct 2026): "signed off". Phase 4 closes: the whole homepage signed off
on the preview.

## Critique against the best-regarded sites (20 Oct 2026)

Will: "can u go through the entire page and tell me what u think of it
compared to good website design with examples and stuff. one thing i would
have to say is the home page feels a bit small ? im not too sure though".

Measured live at 1440x900: the homepage and ten sites selling software to
businesses (Linear, Stripe, Ramp, Attio, Granola, Mercury, Raycast, Lindy,
Sierra, Vercel). Data `assets-2026-10-20/bench/bench.json`, first screens
`design-pass-site-2026-10-20-bench.png`.

| | Herbert AI | The ten |
|---|---|---|
| Hero headline size | 72px | 48 to 86px, median 64 |
| Hero headline width | 409px, three lines | 444 to 1282px |
| Body text | 15px | 12 to 24px, most 14 to 16 |
| Widest text block | 727px | 1024 to 1436px |
| Product shown on the first screen | the board, 727px | Linear, Attio, Lindy, Ramp: 1100 to 1300px of real UI |
| Operating Systems and Herbert Reach screens | scaled to 61%, text 7.4 to 8px | (no equivalent) |
| Proof near the top | none | logos (Stripe, Vercel), a rating (Lindy), a live counter (Ramp) |

Scores, 0 to 5, Claude’s judgement against the ten (5 = as good as the best
of them on that point): first screen says what it sells 4; the product as the
biggest thing on the page 2; type scale 4; proof 1; one clear action 5;
motion with a purpose 4; rhythm and consistency 4. 24 of 35.

The "small" feeling is real and measurable, and it is not the type: the
product is drawn small. The hero headline sits in a narrow column and the
board beside it at 727px, and the two system screens below render their text
at 7 to 8px, under any readable floor, where the best sites run their product
UI across most of the screen at its real size.
Will (20 Oct 2026): "1 and 4".

## [~] Critique fixes 1 and 4: the screens at full size, the body text (options 20 Oct 2026)

Fix 1, drawn by moving each section’s own elements in the page at 1440x900:
`design-pass-site-2026-10-20-fullsize-os.png` and `-fullsize-reach.png`.
Operating Systems: today (61%, text 7.4px); 1 the industries as tabs above and
the screen full width at real size, text 12 to 13px (recommended); 2 the screen
full width with the industries in a row under it; 3 two columns with a wider
screen (78%, about 9px). Herbert Reach: today (61%, 8px); 1 the name and line
left, the story right, the dashboard full width under them (recommended); 2 the
story as a five-step row above the full-width dashboard; 3 two columns with a
wider dashboard (73%, about 9px). At real size the two sections run past one
screen (Operating Systems about 1075px, Herbert Reach about 1255px at 1440x900).

Fix 4: `design-pass-site-2026-10-20-bodytext.png`, How It Works and Operating
Systems with the homepage’s own 14, 15 and 16px text lifted, product screens
untouched. Today; 1 up 1px, body at 16 (recommended); 2 up 2px, body at 17.
Awaiting Will’s picks.
Will (20 Oct 2026): "3, 2, 1".

## [~] Critique fixes: Operating Systems and body text built; Herbert Reach open (20 Oct 2026)

Built: Operating Systems option 3, two columns at 1.62fr and 0.38fr, the list
names only at 18px, so the screen scales to about 78% and the section still
fills one screen; body text up 1px across the homepage’s own copy (labels and
links 16, How It Works facts 17, prices and the employee list 15, the form’s
fields 16), product visuals and buttons unchanged. Not yet built: Herbert
Reach option 2, the story as a five-step row above the full-width dashboard
(drawn in `design-pass-site-2026-10-20-fullsize-reach.png`).
Will (20 Oct 2026): "build the herbert reach row".

## [x] Critique fix 1, Herbert Reach: the story as a row, the dashboard at real size (20 Oct 2026)

Built in `ProductsSection.js`: on laptops the section is one column, the five
steps run as a row (`lg:grid-cols-5`, a 2px rule over each), the In
development pill under them, and the dashboard spans the full width at scale 1
(1184 by 690 at 1440 and 1280, text at its own 12 to 13px; 78% at 1024). The
frame height came down from 740 to 700 to fit the dashboard. Phones keep the
story as a list and the phone version, unchanged. Verified at 1440, 1280,
1024, 375 and 320, motion on and off: no overflow, no errors. The section is
1221px at 1440x900, past one screen, as drawn. As built:
`assets-2026-10-20/reach-row-built-1440.png` and `-375.png`. With Operating
Systems at 78% and the body text up 1px, the three critique fixes Will picked
are built.
Will (20 Oct 2026): "get rid of the 'you own what gets built' at the footer".
The footer line is now "Custom software and AI for small businesses, built in
Adelaide." alone.
Will (20 Oct 2026): "and get rid of the also sectioln". The footer’s Also
column (AI receptionist, Web design Adelaide, Google Ads Adelaide) is gone; the
three pages stay live and in the sitemap but no page links to them now, which
likely costs them a little search equity. The divider above the copyright line
takes the paper border on the homepage.
Will (20 Oct 2026): "ok leave them if it hurts their search ranking - or can u
put them in the metadata or something. having them there ruins the aesthetic
of the page, maybe we can edit what they say or something?" Answered:
metadata and the sitemap help discovery but pass no ranking weight, and hidden
links count as hidden text; /ai-receptionist had no other link on the site
(/services links the other two). Built: the three links in the footer’s quiet
bottom row, in its small mono capitals, as "AI receptionist", "Web design",
"Google Ads", after the copyright; every item in that row now keeps to one
line, which also fixes the phone wrap of "Adelaide · South Australia" and the
phone number. Verified at 1440, 375 and 320: no overflow, no errors.
Screens: `assets-2026-10-20/footer-quiet-1440.png`, `footer-bar-375.png`.

## [~] Phase 5, phones (20 Oct 2026)

Will (20 Oct 2026): "ok looks good" to the critique fixes. Phone sheet:
`design-pass-site-2026-10-20-phones.png`, every section at 375 in page order
(also checked at 320: no sideways scroll). The two never checked as phone
designs: the hero (1491px; the audit button inside the first screen, the
board’s rows reflowed to two columns at their full 15px) and How It Works
(1444px; the three steps stacked, the facts at 17px) both work as phone
designs and need no change. The other five sections were signed off as phone
designs during their details passes. Awaiting Will’s sign-off, ideally on his
own phone.
Will (20 Oct 2026): "phones signed off". Phase 5 closes.

## [~] Phase 6, words and claims: the homepage claims list (20 Oct 2026)

Checked on the homepage and the site-wide text it shares:

| # | Claim or check | Where | Status | Proposed |
|---|---|---|---|---|
| 1 | Every link resolves | 19 links, 2 anchors | clear | none |
| 2 | Voice: no em dashes, AU spelling, no AI-tell words | all page text | clear after a fix: the Herbert Reach table’s en dash placeholders now read $0 | none |
| 3 | No client names, no real proof numbers | all page text | clear | none |
| 4 | Example data says it is an example | hero board, AI Employees cards, OS screens, Herbert Reach dashboard, OS worked-example lines | clear | none |
| 5 | “The first employee’s $3,500 comes off” | How It Works step 3 | overstates: /pilot and /pricing say only for a bigger build signed within 60 days | “The first employee’s $3,500 comes off within 60 days” |
| 6 | “Your business owns it” | How It Works step 3 | overstates: the engagement terms give the client a perpetual licence to the code and ownership of their data, accounts and deployment, and Herbert AI keeps the code IP | “It runs on your own accounts” (the sales brief’s own answer) |
| 7 | “$3,500 fixed. Live in 14 days or it’s free.” | How It Works step 2 | a guarantee; the 16 Sep decisions say it is honoured as written, with a lawyer’s read on the pilot agreement still to come | Will’s call: keep, if it will be honoured |
| 8 | “Herbert OS” as a product name | Operating Systems | clear with conditions (`product/research/markdown/herbert-os-name-check-2026-10-20.md`): no mark, business name or domain holds it; always in full with the industry after it, never PropertyOS, HealthOS, brokeros, Trade OS or Clinic OS, never bare OS; the site already complies (16 uses, all in full) | none |
| 9 | “One builder” | /about’s meta description, public/llms.txt | the wording Will took off the founder note and footer | drop the phrase in both |
| 10 | Herbert Reach sold as defined, marked In development | Products | clear (decision of 19 Oct) | none |
Will (20 Oct 2026): "keep 1, keep 2, keep 3, drop". Items 5, 6 and 7 stay as
written at Will’s word (the 60-day condition and the licence terms are
spelled out on /pilot and /pricing, and the 14-day guarantee is his to honour);
item 9 done: "One builder" is gone from /about’s meta description and from
public/llms.txt. Left for phase 7: the /about section headed "Why one builder".
The homepage claims list is cleared; phase 6 is done for the homepage.

## [~] Phase 7, /pilot: the skeleton (20 Oct 2026)

Will (20 Oct 2026): "start with pilot". Facts: /pilot is where every "Book a
free AI audit" button lands (at #book, the form) and where the nav’s "How it
works" goes (the top). Today, all in the May register: 1 hero, "Find the job
that costs you most.", with a four-term strip (Free, $3,500, 14 days, 100%
credited); 2 How it works, three steps and a link to the sample audit page; 3
What it fixes, six jobs; 4 After the pilot, the operating system, the retainer
and the first-three offer; 5 the form; 6 eight questions; 7 a green-flood
close. To fix whatever the order: step 2 is titled "Will builds your first AI
employee" (breaks the 11 Oct rule, say what happens, not who), and the hero
line nearly repeats the homepage’s How It Works heading.

Three skeletons:
- A. Today’s order in the new register: hero, how it works, what it fixes,
  after the pilot, form, questions, a closing line.
- B. The form first (recommended): the hero carries the offer and the form
  together, so the page’s one job is on its first screen; then the written page
  itself shown at size (the sample audit, the product of the audit, by the
  "show the product" rule); how it works; what it fixes; after the pilot; the
  questions; the page ends on a link back to the form.
- C. The homepage’s shape: hero, what it fixes, how it works, the written page,
  after the pilot, questions, and the form as the last section.
Awaiting Will’s pick.
Will (20 Oct 2026): "show me A B and C so i know what im looking at". Drawn as
whole pages in the new register, each replacing /pilot’s main on the dev server
(real header, footer and fonts, today’s copy, the real sample audit page as the
written page), with numbered section tags: `design-pass-site-2026-10-20-pilot-skeleton.png`,
first screens and whole pages, and `assets-2026-10-20/pilot/skeleton-B-fold.png`.
Awaiting Will’s pick.
Will (20 Oct 2026): "B".

## [x] Phase 7, /pilot: skeleton B built (20 Oct 2026)

`src/app/pilot/page.js` rebuilt for the charter in skeleton B’s order, today’s
copy carried over (step 2 retitled "Your first AI employee, built", the 11 Oct
rule): the offer and the form (`#book` moved onto it), the written page with
an image of the real sample (`public/pilot/sample-audit-page.jpg`, linking to
it), how it works, what it fixes, after the pilot, the eight questions with
their answers, and a link back up. The green-flood close and the May helpers
are gone. `AuditForm` keeps one look now (the paper card, a 3-row message box
on /pilot). Header and footer read a shared `PAPER` list (`/`, `/pilot`): paper
ground, and no header audit button on those pages. Verified at 1440, 1280,
1024, 375 and 320, motion on and off: no overflow, no errors; /pilot#book
lands with the form in view; the /pilot form sends five fields with subject
"· /pilot", the homepage form four. Charter: "Settled: /pilot". As built:
`assets-2026-10-20/pilot/pilot-built-1440.png`, `-375.png`, folds. Next: the
details pass, section by section, from the hero’s heading (it repeats the
homepage’s How It Works line).

## [~] /pilot details, 1 of 9: the hero heading (options 20 Oct 2026)

The nine: the hero heading; the hero intro and terms; the written page’s words;
the headings of How it works, What it fixes, After the pilot and Questions;
the link back up; the phone layout. Line test: `design-pass-site-2026-10-20-pilot-h1-test.png`
(12 lines). Options: `design-pass-site-2026-10-20-pilot-h1.png`. Today
"Find the job that costs you most." (nearly the homepage’s How It Works
heading). 1 "Find the job eating your time and money." (recommended: answers
the homepage’s last question in Will’s own words, the message match an ad
playbook asks for) 2 "Put a price on your busywork." 3 "Where your week goes,
in dollars." Awaiting Will’s pick.
Will (20 Oct 2026): "1 - lines such as 'Book the audit. Keep the page' read
really cheesey and cliche". Built: the /pilot heading is "Find the job eating
your time and money." The couplet note went into writing-style
`references/lines.md` as a rule (no cute slogan couplets).

## [~] /pilot details, 2 of 9: the hero intro and terms (options 20 Oct 2026)

Board: `design-pass-site-2026-10-20-pilot-intro.png`. Today the intro and four
terms, three of them the pilot’s ($3,500, 14 days, 100%). 1 the audit’s own
terms (recommended): a one-sentence intro and Free / 45 min / 2 days / Yours,
the pilot’s terms left to How it works and the questions. 2 no terms. 3 the
short intro and the audit’s terms as one line of small print. Awaiting
Will’s pick.
Will (20 Oct 2026): "1, can u change the heading from Free AI Audit to AI
Audit". Built: the label "AI Audit", the one-sentence intro, and the terms
Free (No obligation), 45 min (On how the business runs), 2 days (Business days
to your written page), Yours (To keep, either way). Verified at five widths,
no term wraps. Carried to the How it works detail: the pilot’s $3,500 and its
14-day guarantee left the hero, so How it works gets price lines per step like
the homepage’s.

## [~] /pilot details, 3 of 9: the written page heading (options 20 Oct 2026)

Board: `design-pass-site-2026-10-20-pilot-page.png`, line test
`-pilot-page-test.png`, plain statements only (no couplets). Today "A written
page on what your admin costs." 1 "This is the page you get back."
(recommended: the sample beside it does the showing) 2 "What your admin costs,
written down." 3 "The audit, written up." Noted: the sample image shows
/pilot/sample-audit in the May register; it gets retaken when that page is
redesigned. Awaiting Will’s pick.
Will (20 Oct 2026): "2". Built: the written page heading is "What your admin
costs, written down."
Will (20 Oct 2026, in the forked session): picked 2 for the written page
heading; applied there as 885f9e6 ("What your admin costs, written down."),
with origin/main merged in (48b704f). The fork runs an AEO pass on its own
branch and worktree (preview/aeo, code/Website-aeo).

## [~] /pilot details, 4 of 9: How it works (options 20 Oct 2026)

Board: `design-pass-site-2026-10-20-pilot-how.png`. Every option adds the price
lines the hero gave up (Free; $3,500 fixed; Live in 14 days, or it’s free).
Today "Audit first. Then fourteen days." (itself a two-beat couplet, no prices).
1 "Live 14 days after you say go." (recommended: plain, true to the terms, the
clock starting at the kickoff; built with a wider measure so "go." does not sit
alone) 2 today’s heading with the prices 3 "How your first job gets handed
over." Awaiting Will’s pick.

## /pilot, section by section (restructured 20 Oct 2026)

Will (20 Oct 2026): "are we doing the details pass per section? did we do that
on the hero?", then "i thought i added the details pass into this design loop
thing, why did u not pick up on this". He had: the roadmap’s phase 7 runs
phases 2 to 6 per page, and phase 3 is one section at a time through five
steps. Claude treated skeleton B’s drawing as every section’s options, built the
whole page and ran a page-wide word list. The roadmap now says a skeleton
drawing is not a section’s options (design-taste `loop/roadmap.md`), and the
memory records the third slip. From here /pilot runs section by section:

| Section | Facts | Options | Pick | Build | Details | Where it stands |
|---|---|---|---|---|---|---|
| 1. Hero with the form | [x] | [x] | [x] | [x] | [x] | Done 22 Oct 2026: heading, label, intro, terms, the form side, spacing (fills the first screen, card level with the heading), the phone layout (a jump button under the intro) |
| 2. The written page | [x] | [x] | [x] | [x] | [x] | Done 22 Oct 2026: the live sheet, text centred against it, no line under the heading, label kept, the link under the sheet on phones |
| 3. How it works | [x] | [x] | [x] | [x] | [x] | Done 30 Oct 2026: "Your first AI employee in four steps." over four stops, each its time and its title only (no rows, no prices), the second stop "Two business days" |
| 4. What it fixes | [x] | [x] | [x] | [x] | [x] | Done 4 Nov 2026 after the redo (Will: "B"): today’s six jobs and sentences, each under an employee that does that job; fit check, words re-read and tidy all recorded below |
| 5. What comes next (was After the pilot) | [x] | [x] | [x] | [x] | [x] | Details built 16 Nov 2026 (Will: "1,2,2,3"); the first-three line dropped from /pilot and /pricing while the Proof lane runs (Will: "Drop it from both"). Done 16 Nov |
| 6. Questions | [x] | [x] | [x] | [x] | [x] | Done 21 Nov 2026: "A, folded", then the five details ("Yep, recommended": heading kept, all closed on load, plus and minus, two runs of six, twelve rows on phones) |
| 7. Back to the form | [x] | [x] | [x] | [x] | [x] | Done 22 Nov 2026: "do B, the form again", then the details: the first section's heading, "Find the job eating your time and money.", centred against the form; label, four fields and dark band as built |

Next: the hero’s remaining details, 1 the form side, 2 spacing, 3 the phone
layout; then section 2’s options.

## [~] /pilot section 1, the hero: remaining detail 1 of 3, the form side (options 20 Oct 2026)

Board: `design-pass-site-2026-10-20-pilot-formside.png`, the first screen at
1440 and the whole hero on a phone. Today the card and a loose "Prefer to talk
now? 0448 111 840" under it. 1 the number inside the card under the button,
"Or call 0448 111 840" (recommended) 2 the form alone, the number left to the
footer 3 the number on the left under the terms. Awaiting Will’s pick. Then
detail 2, spacing, and 3, the phone layout (on a phone the form starts below
the first screen today).
Will (21 Oct 2026): "3". Built: "Prefer to talk now? 0448 111 840" sits on the
left under the four terms; the card stands alone. Verified at 1440, 1280, 375
and 320: no overflow, no errors. Next: hero detail 2, spacing.


## [x] The personal number off the site (21 Oct 2026)

Will: "can u remove the personal number from the website". 0448 111 840 is
gone from every page and file: the /pilot hero line under the terms (so the
hero’s left column ends on the four terms again), the contact card, the footer,
the three SEO pages’ "Prefer to talk?" lines, the demo pages, the /lp pages
(header button, "Prefer to talk?" line, footer and the phone-only sticky call
bar), the sample audit, llms.txt, the business schema and the Google Ads call
conversion, which swapped that number for ad visitors (ads paused since 18
Sep). Preview: 207674c. The live site needs the same on main: branch
`fix/remove-phone` (the AEO session took the schema and llms.txt in fbb8968),
waiting on Will’s push, since the classifier blocks pushes to main. No number
on the site until a business line exists (Twilio 08 number, deferred by Will).

## [x] Stopgap: every page on the paper and ink palette (21 Oct 2026)

Will: "go through all my pages and just make them the same colour theme so at
least it all matches for now while im still redesigning the pages". Colours
only; fonts, layouts and words unchanged. The tokens in `globals.css` move to
the charter: cream #FAFAF8 (paper), cream-alt #F2F2EF, ink #111, ink-soft
#2A2A2A, muted #666, line #E4E4E1, so every older page follows without edits.
Neon green goes: buttons become ink on light grounds and paper on ink grounds,
the three SEO pages’ green closing bands become the paper-alt band, step
numbers and link hovers go to grey, bullet dots to ink, the dark eyebrow rule
to paper. The voice demo’s live dot uses the charter’s done green. Left alone:
the logo mark, the icons and share image, the /lp pages (their own palette,
Will’s 11 Sep pick), the demo pages (WhatsApp look) and the example client site
in MockupProof. Board: `design-pass-site-2026-10-21-colours.html`, 20 pages at
1440 and 375; a computed-style check finds no element left on the May palette,
no overflow except /ai-receptionist at 375 (4px, already on production, left
for that page’s redesign), no console errors.

## [~] /pilot section 1, the hero: remaining detail 2 of 3, spacing (options 21 Oct 2026)

With the call line gone the left column ends on the four terms. Measured at
1440x900: the hero ends at 697px, so the top 105px of the sample page shows
under it (25px at 1280x800), and the card and text are centred against each
other, so the card starts 10px below the label at 1440 and 27px above it at
1280. The homepage hero fills the first screen and ends at the fold. Board:
`design-pass-site-2026-10-21-pilot-spacing.html`, the first screen at 1440 and
1280. 1 fill the first screen, tops level (recommended) 2 fill the first screen,
the card level with the heading 3 today’s height, tops level. Awaiting Will’s
pick. Then detail 3, the phone layout.
Will (22 Oct 2026): "2 - it looks more square and uniform". Built: on a laptop
the hero fills the first screen (lg:min-h, calc(100svh minus the 76px header),
the block centred) and the label sits in its own grid row, so the card starts
level with the heading. Measured: hero ends at the fold at 1440x900, 1280x800,
1024x768 and 1440x720; card top equals heading top at each (287, 237, 221,
197). Phones unchanged (that is detail 3). No overflow, no console errors,
motion on and off. Next: hero detail 3, the phone layout.

## [~] /pilot section 1, the hero: remaining detail 3 of 3, the phone layout (options 22 Oct 2026)

Measured at 375x812: the four terms take 208px as a 2x2 grid, the form card
starts at 709px so the first screen ends at its top edge, and the book button
is at 1265px. Board: `design-pass-site-2026-10-22-pilot-phone.png`, the first
screen and the whole hero for each. 1 the form after the intro, the terms under
it (recommended; the first input at 495px, all four contact fields in the first
screen) 2 the terms as one row of four (first input at 615px) 3 a button under
the intro that jumps to the form, order unchanged. The laptop layout is the
same in every option. Awaiting Will’s pick.
Will (22 Oct 2026): "3". Built: under the intro, wherever the form sits below
the text (below 1024px), the form's own button, "Book a free AI audit ↓",
jumps to the card (`#form`, 24px from the top). Verified at 375, 390, 320 and
768 with motion on and off: the jump lands on the card each time; the button
is hidden at 1024 and 1440; no overflow, no console errors. Checked again in a
real 375x812 viewport (the in-app browser): the tap lands with the whole form
and its button on one screen. Section 1, the hero, is done. Next: section 2,
the written page, three layouts.

## [~] /pilot section 2, the written page: three layouts (options 22 Oct 2026)

Facts: the section shows `/pilot/sample-audit-page.jpg`, captured before the
21 Oct colour pass, so it still shows the old cream and no longer matches the
sample page; it is shown at 29% of its size on a laptop and 13% on a phone, so
the table of jobs, hours and costs cannot be read. The sample page’s data is
the `jobs` list in `sample-audit/page.js` plus the line "Together about
$40,000 a year, and about half of it is one job." Board:
`design-pass-site-2026-10-22-pilot-written.png`, 1440 and 375. 1 today’s
layout with a fresh capture (smallest change, still unreadable, stale again
when the sample changes) 2 the heading and line on top, a capture of the
sample’s title and time table full width near real size 3 today’s two columns
with a live sheet built from the sample page’s own `jobs` list: title, the three
jobs, who, hours, cost a year, the total; real text, reads on a phone, cannot
drift (recommended). Words kept; they are this section’s details pass.
Awaiting Will’s pick.
Will (22 Oct 2026): "3". Built: the picture is gone (and
`public/pilot/sample-audit-page.jpg` with it); a white sheet holds the sample’s
title, its time table and the total as real text. The figures moved to
`components/site/sample-audit.js` (SAMPLE_TITLE, SAMPLE_JOBS, SAMPLE_TOTAL),
which /pilot/sample-audit now reads too, so the two cannot drift. Table from
768px up, a stacked list below; figures and their units never split (also
applied to the sample page’s own list). The sheet is not a link; "Read the
whole sample" beside it is. Verified at 1440, 1280, 1024, 768, 375 and 320,
motion on and off: no overflow inside the sheet or on the page, smallest text
14px in the table and 10.5px for the labels on a phone, no console errors; the
title, the three costs and the total match the sample page. Next: section 2’s
details pass.

## [~] /pilot section 2, the written page: details 1, the text against the sheet (options 22 Oct 2026)

Section 2’s details: 1 how the text sits against the sheet, 2 the line under
the heading now the sheet shows the table, 3 the phone order (the link comes
before the sheet). Detail 1 facts: the text column is centred against the
sheet, so neither tops nor bottoms line up. Board:
`design-pass-site-2026-10-22-pilot-written-align.png`, 1440 and 1024. 1 tops
level 2 the sheet level with the heading, the label alone above (recommended,
the hero’s rule) 3 bottoms level. Phones unchanged. Awaiting Will’s pick.
Will (22 Oct 2026): "i liked the centred". Today’s alignment stays (the text
centred against the sheet); nothing to build. Recorded in design-taste’s
herbert-ai overlay: alignment is judged per section, not copied from the hero.
Next: details 2, the line under the heading.

## [~] /pilot section 2, the written page: details 2, the line under the heading (options 22 Oct 2026)

Facts: today’s line, "This one is a sample, for a made-up four person
accounting practice: the jobs, the hours, what each costs a year, and the first
one to hand over.", repeats the practice the sheet’s title names and lists what
the sheet shows. The whole sample goes on to "Start here" (the first AI
employee to build) and "The next twelve months"; the hero’s terms promise the
written page within two business days. Board:
`design-pass-site-2026-10-22-pilot-written-line.png`, 1440 and 375. 1 "A
sample, for a made-up practice. The whole page goes on to the first AI employee
to build and a plan for the next twelve months." 2 "Yours comes back like this
within two business days, from your own figures. This one is for a made-up
practice." (recommended) 3 "A sample, for a made-up practice. Every figure on
it is illustrative." Awaiting Will’s pick.
Will (22 Oct 2026): "none of those options are that great". The three had
been drafted straight, skipping the line test the Lines register requires for
word details. Line test run: `design-pass-site-2026-10-22-pilot-written-linetest.png`,
32 lines numbered and scored out of 5 (three out at the gates), and in every
option the made-up note moves into the sheet’s label ("Sample audit page · a
made-up practice"). A no line (recommended: the sheet shows what the line used
to list, and Will has dropped explaining lines three times on this page) B line
17, "Back in two business days, and yours to keep." (4 of 5) C line 6, "Worked
out from your own hourly rates, not guesses." (3.5 of 5). Awaiting Will’s pick.
Will (22 Oct 2026): A, no line. Built: the line under the heading is gone and
the sheet’s label reads "Sample audit page · a made-up practice". Verified at
1440, 1280, 1024, 768, 375 and 320, motion on and off: no overflow, no console
errors. Will then questioned the label ("idk if i like the 'what you get back'
as the heading"), so the label gets its own line test next, then details 3,
the phone order.

## [~] /pilot section 2, the written page: the label (options 22 Oct 2026)

Will: "idk if i like the 'what you get back' as the heading" (the grey label
above the heading). Line test: `design-pass-site-2026-10-22-pilot-written-label.png`,
31 labels numbered and scored out of 5, six out at the gates. A line 2, "The
written page", the hero’s own name for it (recommended, 3.5 of 5) B line 4,
"The page you keep" (top score, 4 of 5) C line 11, "Two days later" (3.5 of 5).
The heading under it stays. Awaiting Will’s pick; then details 3, the phone
order.
Will (22 Oct 2026), after seeing every section’s label and heading listed:
"ok the section names are fine". "What you get back" stays; nothing to build.
Next: details 3, the phone order.

## [~] /pilot section 2, the written page: details 3, the phone order (options 22 Oct 2026)

Facts: on a phone the section stacks label, heading, the "Read the whole
sample" link, then the sheet, so the link offers the rest before any of it is
seen. Board: `design-pass-site-2026-10-22-pilot-written-phone.png`. 1 the link
under the sheet on phones, laptops unchanged (recommended: the offer after the
proof) 2 the link as the sheet’s last line at every width 3 as 1, as a
full-width outlined button. Awaiting Will’s pick.
Will (22 Oct 2026): "1". Built: on phones and tablets the "Read the whole
sample" link sits under the sheet (one `ReadSample` link, shown beside the sheet
from 1024px and under it below that). Verified at 1440, 1024, 768, 375 and 320,
motion on and off: one visible link at each width, 21px under the sheet on
phones, no overflow, no console errors. Section 2 is done. Next: section 3,
How it works, its layout three ways.

## [~] /pilot section 3, How it works: three layouts (options 22 Oct 2026)

Facts: the section is three columns (step, title, three facts), the same layout
as the homepage’s How It Works, which covers the ladder where this covers the
pilot; nothing in it shows the fourteen days its heading promises. Board:
`design-pass-site-2026-10-22-pilot-how.png`, 1440 and 375. 1 the fourteen days
as a timeline: one line from the audit to day 14, the build segment marked in
fourteen ticks, four stops (the audit, your written page within two business
days, the build from your go, live on day 14), vertical on a phone
(recommended) 2 the steps as rows, title left and facts right 3 the steps as
three white cards with large numbers. Facts are today’s STEPS and the hero’s
terms; the audit’s fact is the hero intro’s "how your business runs and where
the hours go". The pending 20 Oct heading options (details 4 of 9) wait for
this section’s details pass. Awaiting Will’s pick.
Will (22 Oct 2026): "1". Built: `Timeline` in pilot/page.js, an ordered list
of four stops from the new STEPS (when, title, facts), the line along the top
from 1024px with fourteen ticks over the build, down the left below that; the
line stops at the last stop. Verified at 1440, 1280, 1024, 768, 375 and 320,
motion on and off: the segments meet end to end at each width, 14 ticks on
laptops and none on phones, no overflow, no console errors. Next: section 3’s
details pass (the heading options from 20 Oct among them).

## [~] /pilot section 3, How it works: details 1, the pilot’s price (options 22 Oct 2026)

Facts: the page states the pilot’s price only in an FAQ question ("What do I
actually get for $3,500?") and in After the pilot; the timeline’s build stop
does not say what it costs. The homepage’s RUNGS[1].price says "$3,500 fixed.
Live in 14 days or it’s free." Board:
`design-pass-site-2026-10-22-pilot-how-price.png`. 1 on the stops: "Free" under
the audit, the homepage’s price line under the build (recommended) 2 one line
under the timeline, "The audit is free. The build is $3,500 fixed, live in 14
days or it’s free." 3 in the grey when lines ("45 minutes · free", "14 days
from your go · $3,500 fixed"), dropping the promise. Awaiting Will’s pick.
Will (22 Oct 2026): "i like 1, but all the prices being on different levels i
dont like". Built: "Free" on the audit and the homepage’s "$3,500 fixed. Live
in 14 days or it’s free." on the build, both read from RUNGS so the pages
cannot drift; on laptops each stop is a column and its price sits at the foot,
so the two share one line (653px at 1440, 599 at 1280, 585 at 1024). On phones
each price follows its own stop. No overflow, no console errors, motion on and
off. Next: section 3’s other details.
Will (23 Oct 2026): "yeah idk about the gap, but idk alternatives. i also dont
like the yours to keep either way". At the foot of the stops the prices are
level only by sitting under the tallest stop, so the gap is built in. Board:
`design-pass-site-2026-10-23-pilot-how-price2.png`, 1440, 1024 and 375; every
option drops "Yours to keep either way" from the written page stop. 1 the
prices above the line over their stops, level by construction, no gap; under
the title on a phone (recommended) 2 under the titles, level only while every
title fits one line (at 1024 the audit’s title wraps and its price drops) 3 at
the foot, as built. Awaiting Will’s pick.
Will (23 Oct 2026): "maybe we move the timeline to be at the bottom?" Drawn
three ways, `design-pass-site-2026-10-23-pilot-how-bottom.png`, 1440 and 1024;
the line is its own row so it runs straight under every stop. 1 the line as an
axis: titles and facts above starting level, each stop’s when and price under
the line, level by construction (recommended) 2 everything sits on the line,
ragged tops 3 today’s order with the line moved under and the prices sitting
on it. Phones keep the line down the left, each price under its title. All drop
"Yours to keep either way". Awaiting Will’s pick.
Will (23 Oct 2026): "i dont like any of these. is there something where i can
actually edit the page - claude design?" Claude Design now lives in Claude as
the Design canvas (the standalone claude.ai/design closes by 14 Dec 2026). The
section went onto a canvas for him to edit by hand:
https://claude.ai/artifact/QGdGVfpAm5PRZPNRBEeCkb ("Pilot page: How it works"),
two artboards, laptop (1440, a page) and phone (390), both as built minus
"Yours to keep either way". When he says he is done, the session reads his
edited artboards and builds them into pilot/page.js.
Will (23 Oct 2026), on the canvas: "actually im happy with how it is now, but
have the times above the timeline". The canvas was read back unchanged, then
built: phones keep the line down the left; from 1024px each stop’s time sits
above the line, the line runs across, the stop sits under it, the rows shared
through CSS subgrid so the line stays straight however a time wraps; the
fourteen ticks sit over the build; "Free" and the pilot’s price share one
level at the foot; "Yours to keep either way" is gone. Verified at 1440, 1280,
1024, 768, 375 and 320, motion on and off: every segment ends at the next dot,
the times end at the line, the prices level, no overflow, no console errors.
Section 3 is done. Next: section 4, What it fixes. Open question for Will: the
hero’s fourth term, "Yours: To keep, either way", says the same thing.

## [~] /pilot section 3, How it works: the heading (line test 23 Oct 2026)

Correction: section 3 was marked done above after the canvas, but its details
pass is not finished; the stops’ wording (times, titles, facts) has had no line
test. Will (23 Oct 2026): "i dont like the title for section 3". Today’s "Audit
first. Then fourteen days." is a two-beat slogan couplet (scores 0 on his
shape). Line test: `design-pass-site-2026-10-23-pilot-how-heading.png`, 30
lines numbered, six out at the gates. A line 3, "The job eating your time,
handed over in 14 days." (4 of 5, picks up his hero line; recommended) B line 2,
"One job off your plate in 14 days." (4 of 5) C line 6, "Live in 14 days, or
it’s free." (3.5 of 5). Awaiting Will’s pick; then the stops’ wording.
Will (24 Oct 2026): "idk about any of these, im struggling with this
section", then "park it". The section’s first two stops repeat what the hero
and section 2 already say, so every heading summarises four stops when only the
14 days and the price are new; the way back in is Will’s own answer to "what
happens after the audit?". Today’s heading stays; the heading and the stops’
wording come back together. Next: section 4, What it fixes, straight to its
details pass (Will: "no lets just do the details pass").

## [~] /pilot section 4, What it fixes: the details pass (options 24 Oct 2026)

Will: "no lets just do the details pass" (no layout options). Three details on
one board, `design-pass-site-2026-10-24-pilot-fixes.png`. 1 the heading names
one job above a grid of six: "The jobs everyone hates doing." (recommended),
"Got a job everyone hates doing?", "Which job does everyone hate doing?" 2 the
six descriptions carry slogan beats ("Entered once, synced everywhere.",
"drafted for you, checked by you, sent in seconds.", "on time, every time"):
plain sentences (recommended), the names only, or the names with one line for
all six 3 headings that leave one word alone ("doing.", and "days." in How it
works): text-wrap balance on every heading (recommended). Awaiting Will’s
picks.
Will (27 Oct 2026): "1,1,1". Built: the heading is "The jobs everyone hates
doing."; the six descriptions are plain sentences; every heading on /pilot
balances its lines (`text-balance` on the hero h1 and the H2 component).
Verified at 1440, 1280, 1024, 375 and 320, motion on and off: the hero still
ends at the fold with the card level with the heading, no heading leaves one
word alone at 1440, no overflow, no console errors. Section 4 is done. Next:
section 5, After the pilot.

## [x] /pilot section 1, the hero: the intro sentence removed (27 Oct 2026)

Will: "ok on section 1, i think we remove the sentences under the 'Find the job
eating your....'". Built: the heading goes straight to the four terms (and on
phones to the jump button). Verified at 1440x900, 1280, 1024, 1440x720, 375 and
320, motion on and off: the hero still ends at the fold with the card level
with the heading; the text column now ends about 125px above the card’s foot at
1440; on a phone the form starts 135px higher (650 against 785 at 375); no
overflow, no console errors.

## [~] /pilot section 1, the hero: the terms (options 27 Oct 2026)

Will: "what is the 45 min? and the to keep, either way under yours is a bit
cringey?" The 45 minutes is the audit call (sales/ai-audit.md, "The call,
forty five minutes"); with the intro gone, "On how the business runs" no longer
says so. Board: `design-pass-site-2026-10-27-pilot-terms.png`, 1440 and 375.
1 three terms, Yours gone: Free / No obligation, 45 min / One call on how your
business runs, 2 days / To your written page (recommended) 2 the same three in
one or two words (One call, Your written page) 3 four terms, Yours as "The
page, whatever you decide". Three terms sit three across on a phone too.
Awaiting Will’s pick.
Will (27 Oct 2026): "1, instead of 2 days, do 48 hours, and i want somethign
else underneath it, idk what though". 48 hours is a tighter promise than two
business days (a Friday audit is due Sunday), and two business days is written
in about 18 places on the site (the timeline, FAQs, pricing, industry pages,
thanks page, llms.txt, schema), the booking auto-reply and the run sheet and
onboarding docs; asked whether the promise itself becomes 48 hours. Label line
test: `design-pass-site-2026-10-27-pilot-terms-label.png`, 23 labels, four out
at the gates. A "Your costs, on one page" (4 of 5, recommended) B "The job to
hand over first" (3.5) C "What each job costs you" (3). On a phone "48 hours"
wraps in its column; the build sets the figures smaller there. Awaiting Will.
Will (27 Oct 2026): "ok 2 days then", then "A". Built: three terms, three across
at every width: Free / No obligation, 45 min / One call on how your business
runs, 2 days / Your costs, on one page. The promise stays two business days
everywhere; the timeline below spells it out. The figures drop to 21px under
360px wide so "45 min" and "2 days" stay on one line. Verified at 1440, 1280,
1024, 768, 375, 360 and 320, motion on and off: the hero still ends at the fold
with the card level with the heading, no overflow, no console errors. Section 1
is done again.

## [~] /pilot section 2, the written page: the sheet as proof (options 27 Oct 2026)

Will: "it kills our proof if we say its made up and a sample... we dont have to
say its made up". Removing every sign it is an example would present invented
figures as a real client’s result (Australian Consumer Law, and the site’s own
rule that savings come from a client’s own figures); so the label changes what
it claims, and a small note stays. Then: "does that image of the audit
actually represent what an actual audit would look like": the sheet is the
real template’s first section (`business/sales/audit-report-template.md`); the
template goes on to Start here (the first AI employee, saving, payback,
price); the total line is the sample page’s only. Then: "show me images of
your examples. why are u forgetting to do that" (options must be drawn, never
only described). Board: `design-pass-site-2026-10-27-pilot-sheet-proof.png`.
1 label "What your page looks like", a small "Figures are illustrative." 2 as
1 with Start here (the document chaser: about $13,800 a year saved, payback
about three months, $3,500 fixed) and no total line, as the template
(recommended) 3 as 2 keeping the total line. Open for Will too: the report
template’s footer still carries his mobile. Memory to write once the
info-review marker clears: draw options, never only describe them.
Will (27 Oct 2026): "but is the sheets format what the actual format would look
like?" No. The real report, the template filled with the same example and
rendered through the Word brand template, is three pages: a cover, then two of
content (serif type, a grey-headed table, the Herbert AI header). The sheet is
the first table only, in the website’s type. Side by side:
`design-pass-site-2026-10-27-pilot-report-vs-sheet.png`. It also exposes a
wording problem: the site promises "a written page" and "Your costs, on one
page", and the run sheet a "one page audit", but the report is three pages.
Will (27 Oct 2026): "2": the report stays three pages and the site stops
promising one page. Built: "written page" reads "written report" across the
site (the homepage hero line, FAQs, pricing, contact, industry and demo pages,
the thanks page, the sample page and its metadata, the booking auto-reply,
llms.txt, the search schema, the /pilot timeline’s "Your written report").
Two details drawn for his pick, `design-pass-site-2026-10-27-pilot-report-wording.png`:
the hero label under 2 days (1 "Your costs, in a written report", recommended;
2 "Your written report"; 3 "Your costs, written up") and the sheet (1 label
"What your report looks like" and a small note; 2 as 1 with Start here; 3 page
2 of the real report as sent, recommended). Not touched here: the sales run
sheet and the onboarding docs ("one page audit", "a written page"), including
the pack Liam received on 27 Oct; another session worked on those today.
Will (27 Oct 2026): "2, 1 and update". Built: the hero’s third term is "2 days
/ Your written report"; the sheet’s label is "What your report looks like" with
a small "Figures are illustrative." at its foot, table and total unchanged.
Verified at 1440, 1024, 375 and 320: hero ends at the fold with the card level
with the heading, no overflow, no console errors. The run sheet and
onboarding docs move to "report" in the files repo.
Will (27 Oct 2026): "we dont need the 'what your report looks like' on the
report". Built: the sheet opens on its title; the small "Figures are
illustrative." stays at its foot. Verified at 1440, 375 and 320: no overflow,
no console errors.

## [x] The site’s tone of wording (options 28 Oct 2026)

Will (28 Oct 2026), on How it works: "idk about the 'one job and a name, say an
AI document chaser' and the 'a progress update, not a project plan' i think the
problem we have been having is that we did not establish a tone of wording
across the site". The lines were set section by section with no shared voice.
Three tones, each applied to the same eight timeline lines and drawn on the
page, facts from the pilot run sheet ("What the client sees"): board
`design-pass-site-2026-10-28-tone.png`. A plain facts: what happens, short
statements a buyer could check, the same grammar on every line, no asides,
slogans or not-this-but-that (recommended: how the lines he kept already read)
B the owner’s voice: you-statements, contractions, conversational C spec
sheet: terse noun phrases. The pick becomes the rule for every line on the
site (written into writing-style’s Marketing register when the info-review
marker allows), then /pilot is rewritten to it.
Will (29 Oct 2026): "A". Asked what tone the site had: four registers that
accrued pass by pass, the headings as two-beat statements ("Audit first. Then
fourteen days."), the body paragraphs as facts with an owner’s warmth ("Then
it’s free. The clock starts when..."), the short lines in whichever mood the
pass was in, and the boards in the system’s own voice ("Approved by Mia,
sent"); the friction on How it works was a short line borrowing the headings’
rhythm. Built: the rule in CHARTER.md ("The wording: plain facts": the three
layers, seven checkable points, the eight rows as built) and in writing-style
(the Marketing register’s "Site copy is plain facts", a Will’s shape bullet
and a calibration entry in lines.md; claude-skills 7098084). The eight rows as
drawn in A. The body lines that broke the rule, rewritten: on /pilot the FAQ
aside "say an AI document chaser" and "Software, not a report.", "we’ve had
the kickoff chat", "Most people read it", "If your team groans about it, it
qualifies", the OS card’s opener "When one job runs itself, the next ones
follow" (now the 29 Oct fact: each employee after the first is a card in the
same dashboard, and the dashboard grown to run the office is the AI operating
system) and "the proof is what we are short of"; the same OS opener in the
shared ladder body (/about and the industry pages); on /services "they need
somewhere to live", three "rather than" contrasts and "The spreadsheet that
became a system"; on /industries "Not on the list?"; on the industry pages "It
is not one big task. It is the same small one" and "rather than replacing it";
on /pricing "Not a range, no hourly creep", "Cutting the price would not make
it more useful", "Most people", "Software, not a report", "not billed as it
goes", "never against a status report" and "runs on ours"; on /faq three "say"
asides and "kickoff chat". The accountants’ ask ("Most firms your size lose
days... Is that you?") became a plain question like the other three. Not
changed: every heading, the boards, the hero, and the home page, whose ladder
rows already read as A. Open: /about, /contact and /start speak in Will’s
first person, against the 19 Oct rule that founder copy names him in the third
person; "The systems, not the slides." on /work is a contrast heading; /pilot
still says "pilot" in its labels and questions after the 13 Oct naming
decision. Board of the three /pilot sections as built:
`design-pass-site-2026-10-29-tone-a.png`.
Verified at 1440 and 375 on the Windows PC: no overflow on /pilot, /services,
/pricing, /faq, /industries, /industries/accountants or /about, no page errors,
no failed requests, no console errors; eslint clean; the Vercel preview build
of the push succeeded. Two things about the tooling on this machine, so the
next pass does not chase them: Turbopack panics here ("Next.js package not
found", likely the space in the repo path), so the dev server runs on webpack
(`next dev --webpack`, the untracked root `.claude/launch.json`); and under
webpack the board script logs "Invalid or unexpected token" page errors when
it writes its screenshots into docs/design, because the dev watcher rebuilds
on the writes. The same script with its output outside the tree logs none, so
the errors are the watcher, not the pages.

## [x] /about, /contact and /start in the third person (30 Oct 2026)

The tone pass left three pages in Will’s first person ("Hi, I’m Will
Herbert. I build...", "Tell me what’s slow...", "Tell me about your
business"), against the 19 Oct 2026 rule that founder copy names him in the
third person and the brand speaks. Asked, Will (30 Oct 2026): "Yes, do it
here". Built: /about opens "Will Herbert builds the software small businesses
run on.", the intro is "built in Adelaide by Will Herbert. He builds...", "You
deal with him", "so that is what he builds now", the label "How working with
Herbert AI goes", Why one builder reads "There is no sales rep, no account
manager and no junior who escalates to a senior. Will runs the audit, does the
build and gives the walkthrough with your team.", and the close "The audit goes
through how your week runs, and what the repetitive parts are costing you comes
back in writing within two business days, whether or not you build anything."
/contact opens "Say what’s slow, what’s broken, or what doesn’t exist
yet." and no longer says "or call" (there is no phone number on the page or
the site; the metadata lost "call" too). /start opens "Tell Herbert AI about
your business." and "A reply comes back within a business day". The auto-reply
emails stay in Will’s first person: they are emails from him, the Email
register. Board: `design-pass-site-2026-10-30-third-person.png`. Verified at
1440 and 375: no overflow, no page errors, no console errors; eslint clean.
Will (30 Oct 2026): "Merge". The branch merged to main with the tone pass and the third-person pass on it.

## [~] /pilot section 5, After the pilot: facts and options (30 Oct 2026)

Will (30 Oct 2026): "ok lets continue on the rebuild". The roadmap’s next step
was /pilot section 5, built from the skeleton only on 20 Oct.

Facts, from the pilot run sheet ("Days 14 to 30"), the engagement process
("After 30 days the client picks one") and the one-pager prospects see
("After day 14", "After the first one"):

1. The first 30 days after go-live are included. At day 30 the client picks
   one of three: keep it running for $200 a month (hosting, fixes, normal AI
   usage, heavier usage at cost with notice first), take it with them onto
   their own accounts with a written guide, or go ahead with the full build.
2. A reminder goes out a week before day 30. With no choice made it is paused
   and the data is sent to the client; the move onto their accounts stays
   available.
3. The full build is the AI operating system: the next AI employees and the
   dashboard they work in, on the client’s own accounts, from $25,000,
   scoped after the audit. The $3,500 comes off a build signed within 60 days.
4. Every AI employee works inside one dashboard; a second employee is a second
   card in it, and the dashboard that grows is the AI operating system (Will,
   29 Oct 2026).
5. Support after the full build is from $1,000 a month.
6. The first three pilot clients who agree to a named case study and a
   testimonial get 90 days of included care instead of 30 (16 Sep 2026
   identity decisions).

What this shows about today: the middle card, "Keep it running", gives a
retainer from $1,000 a month straight after the pilot, where keeping the pilot
running is $200 a month, and the day 30 choice, taking it with you included,
is only in the questions. Not found in any document: a price for the handover
("take it with you"), so no option states one; and a price for a second AI
employee on its own, so no option prices one.

Options, drawn from `/lab/pilot-after` at 1440 and 375, heading kept as today
in every one (a detail for after the pick). Board:
`design-pass-site-2026-10-30-pilot-after.png`. Today: the three cards. A, day
30’s three choices: keep it running at $200 a month, take it with you, or the
full build from $25,000 with the $3,500 taken off within 60 days; the pause and
the first three in a line under; text only. B, the dashboard grows
(recommended): the three stages with their prices beside the dashboard the
first AI employee ships in, Penny live on one card with a request waiting, and
Nora, Fern and Ray queued in the same dashboard as "On the roadmap", the
example practice labelled. C, the line goes on: section 3’s timeline carried
on past day 14, day 30, the AI operating system within 60 days, then kept
running from $1,000 a month. Verified: no overflow at either width, no page or
console errors. Awaiting Will’s pick.
Will (30 Oct 2026): "B, dashboard".

## [~] /pilot section 5, After the pilot: B built, details 1 to 5 (30 Oct 2026)

Built from Will’s pick: `components/site/AfterPilot.js`, a client component
(the avatar glyphs live in client modules, and /pilot is a server page), in
place of the three cards and the AFTER list. The stages (Day 14, Day 30,
within 60 days) sit beside the dashboard, Penny live with Mrs Nguyen’s request
and Nora, Fern and Ray queued as "On the roadmap", the example practice
labelled in the bar; the line under carries support from $1,000 a month and
the first three. Phone fixes made while verifying, at 320: the bar drops "Day
14" below 640px so "An example accounting practice" shows whole, each queued
card puts "On the roadmap" under its name, the buttons tighten. Verified at
1440, 1280, 1024, 375 and 320, motion on and off: no overflow, no page or
console errors; eslint clean. As-built sheet:
`design-pass-site-2026-10-30-pilot-after-built.png`.

Details, drawn from `/lab/pilot-after-details` with the section’s own
component, option 1 of each as built. Board:
`design-pass-site-2026-10-30-pilot-after-details.png`.

1. The stages: 1 as built, three (recommended: day 30’s $200 is the fact the
   section was missing, and it stays a stage) 2 four, support after the build
   as a stage, the first three alone under 3 two, day 30’s choice in the line
   under.
2. The dashboard: 1 as built 2 each queued card says its job in a line from
   the homepage roster (recommended: "On the roadmap" reads as names until it
   says what they would do) 3 Penny and Nora both live, Fern and Ray queued.
3. The line under: 1 as built, support and the first three 2 support in the
   third stage’s price, the first three alone under (recommended: each price
   sits with its stage, as the timeline does) 3 no line, the first three left
   to /pricing.
4. The phone order: 1 as built, stages then dashboard 2 the dashboard first 3
   the dashboard after Day 14 (recommended: the picture lands where the line
   names it).
5. The heading, "One job first. Then the system.": kept, since it says what
   the drawing shows; a line test only if Will asks.

Awaiting Will’s picks.

## [~] The cold read: every line as a stranger (30 Oct 2026)

Will (30 Oct 2026), after onboarding Liam: "i realise that a lot of the
information on the site doesnt really make sense? if i was someone who had no
idea about the business, some of the points are hard to get an idea of what it
actually is". On section 3 he had already cut "in plain English" (3d189b6),
asked what "Its drafts checked by your team" means, and doubted the twelve
month roadmap row. The cause: the tone rule’s test was "words a buyer could
check against the run sheet", a truth test, so a row true to the run sheet and
meaningless without it passed. The charter’s rule 1 now reads "words a
stranger could picture with no knowledge of the business", checked by a cold
read, never the run sheet; rule 8 says a coined term (AI audit, AI employee, AI
operating system, Herbert OS, the first three) is said in plain words the first
time it appears on a page; rule 9 lists the trade words and the owner’s word
for each. Then every organic page read as an owner who has never heard of the
business: `design-pass-site-2026-10-30-cold-read.md`, 69 rows, 12 of them the
terms that recur (fixing those fixes most of the rest), each with what a
stranger meets and a plain version, numbered so Will can mark by row. The
largest: "AI audit" reads as an audit of your AI, and the recommendation is to
keep the name (booking page, call script, sales documents) and let the line
under every audit button define it. The plain definitions already exist, in
/faq’s first answer and /services’ second section, at the bottom of the
funnel. Nothing built. Awaiting Will’s marks; Liam’s own marks on the live
site would be the better list.
Will (30 Oct 2026): "All 69". Built, 83 substring edits across Hero.js, the
shared ladder, /pilot and its What comes next component, /services, /work and
the footer, /industries and the industry pages, /pricing, /about, /faq,
llms.txt and the search schema; three lines the read had missed got the same
term rules (the /work close, the first /faq answer, one llms.txt line). On
/pilot the build stop now opens on "Software that does one office job every
day", four rows, and its price still sits level with the audit’s. Left as
they are, on purpose: the boards’ own status lines ("a person approves what
goes out" inside a screen is the product’s label), the sample report’s
"pilot" (it mirrors the real template, which still says pilot), the /services
heading "One job each. A person approves what goes out." (a heading, for a
line test if wanted), and the unused WorkSection. Verified at 1440 and 375 on
all eleven organic pages: no overflow, no page or console errors; eslint
clean. Board of the thirteen changed sections:
`design-pass-site-2026-10-30-cold-read-built.png`.
Will (30 Oct 2026): "Merge". main fast-forwarded to 1262853; production carried the new lines 45 seconds later, read back on /, /pilot and /work.

## [~] /pilot section 3, How it works: the heading and the rows under Live (line test 30 Oct 2026)

Will (30 Oct 2026): "for section 3, idk about the heading for that 'audit
first, then fourteen days' and idk about any of the wording under live", and
"section 4 isnt done". The 23 Oct test had found that a heading summarising
all four stops fails because the first two repeat the hero, and that the way in
is his own answer to "what happens after the audit?". Line test:
`design-pass-site-2026-10-30-pilot-how-lines.png`, 30 headings scored out of 5
(Picture, Prove, Only us, Device, Will’s shape), six out at the gates, and the
Live rows scored as four sets. Drawn on the live section at 1440 and 375:
`design-pass-site-2026-10-30-pilot-how-words.png`. Heading: A "Your first AI
employee in four steps." (4.5, recommended: top score with his shape, the four
stops named for what they make) B "From the audit to day 14." (4) C "What
happens after you book." (3.5, the owner’s question as a statement). Today
scores 3, shape 0 as a couplet. "How your first AI employee gets built." also
scores 4.5 but doubles the label above it. Rows under Live: A "Doing the job on
your actual clients" / "Nothing sent until your team says yes" / "A
walkthrough with your team" / "The next jobs to hand over, in order" (5,
recommended: one fact a row, and "your team says yes" is his own heading’s
phrase) B the owner’s day, with the two pre-tone-pass rows he never objected
to (4) C the run sheet’s own list with the log, the next jobs left to the
questions (4.5). Today scores 3. Section 4 reopened in the roadmap: its
details pass ran 27 Oct on his word with no options step, and he has not
signed it off; what is missing is his to say. Awaiting Will’s picks.
Will (30 Oct 2026): "i think we remove the lines under the timeline headings
altogether. and have your first ai employee in four steps". Heading A, and no
rows under any of the four stops.
Built: the heading, and each stop is its time and its title, the two prices
level at the foot; the Facts rows and their component are gone from the page.
The rows’ facts live on in the questions (what the $3,500 gets, the audit)
and in section 5. One consequence for the charter’s rule 8: with the row
"Software that does one office job every day" gone, /pilot’s first use of
"AI employee" is this heading, bare; the definition now sits in section 5 and
the questions. Verified at 1440, 1280, 1024, 375 and 320, motion on and off: no
overflow, no page or console errors; eslint clean. As-built sheet:
`design-pass-site-2026-10-30-pilot-how-built.png`. Section 3 is done.
Will (30 Oct 2026): "i think we remove the free and the 3500 fixed as well". The two prices go from the stops too; each stop is its time and its title.
Will (30 Oct 2026): "and have two business days instead of within". The second stop reads "Two business days".
Built: the two prices gone from the stops (the 22 Oct detail about prices on
one level is moot), the second stop’s time "Two business days", the page’s
ladder import dropped as unused. The timeline is four times and four titles.
Verified at 1440, 1280, 1024, 375 and 320, motion on and off: no overflow, no
page or console errors; eslint clean. Sheet refreshed:
`design-pass-site-2026-10-30-pilot-how-built.png`.
Will (30 Oct 2026): "Merge". main fast-forwarded to a279400; production carried the new section 60 seconds later, read back from /pilot.

## [~] /pilot section 3: the label above the heading (options 31 Oct 2026)

Will (31 Oct 2026): "i think we change the name of section 3 from How it works
to something that is more fitting as well?" With the heading now "Your first AI
employee in four steps.", the label "How it works" doubles its how and adds
nothing. The labels are judged as a set (22 Oct), so each option is drawn on
the live section with the six labels listed under it:
`design-pass-site-2026-10-31-pilot-how-label.png`. 1 "The timeline"
(recommended: names the thing on the page, the way "Questions" does) 2 "Start
to finish" (the span, in the owner’s words) 3 "When it happens" (what the
four stops add, the dates). Also shown this turn: section 4 as it is live, for
Will to say what is not done about it. Awaiting his picks.
Will (31 Oct 2026): "1". Built: the label reads "The timeline"; the page’s nav name and breadcrumb stay "How it works", since they name the page, not the section.

## [~] /pilot section 4, What it fixes: the options it never had (3 Nov 2026)

Will (3 Nov 2026): "ok lets resume the redesign", after "section 4 isnt done"
(30 Oct). Its 27 Oct details pass ran on his word with no options step, so
these are the section’s options, drawn from `/lab/pilot-fixes` and, for the
removal, on the real page. Board: `design-pass-site-2026-11-03-pilot-fixes.png`.
Today: six office jobs, a name and a sentence each, generic. A remove the
section: the timeline runs straight into What comes next; the written report
(section 2) already shows jobs with hours and costs and the form asks for the
reader’s own job. B by industry (recommended): the job each kind of office
loses most to, in the industry pages’ own words (shared.js INDUSTRIES), each
linking to its page, so a reader finds their office in one line, the thing
the cold read found missing; four rows, hospitality has no page yet. C with
the AI employee that takes it: today’s six, each under an example roster
employee (Penny, Nora, Max, Rita, Emma, Vic). Also checked: the real-estate
pages’ "See a property manager’s dashboard" link to the demo subdomain lands
on its dashboard with a 200, so the broken sign-in routes found by the 3 Nov
pen test touch nothing the site links to. No overflow, no page errors.
Awaiting Will’s pick.
Will (3 Nov 2026): "C". Each job under the example AI employee that takes it.

## [~] /pilot section 4, What it fixes: C built, tidied, details 1 to 3 (3 Nov 2026)

Built from Will’s pick: `components/site/FixesGrid.js`, a client component (the
avatar glyphs live in client modules and /pilot is a server page), in place of
the FIXES grid. Each of today’s six jobs sits under an example roster
employee (Penny · Requests, Nora · Intake, Max · Sales Coordinator, Rita ·
Rebookings, Emma · Maintenance, Vic · Margins), with "Example AI employees, one
for each job. Yours are named at kickoff." under the grid at the page’s note
size. Verified at 1440, 1280, 1024, 375 and 320, motion on and off: no
overflow, no page or console errors; eslint clean. As-built sheet:
`design-pass-site-2026-11-03-pilot-fixes-built.png`. Tidy pass (loop/tidy.md),
on the build: single-word last lines ("them.", "times." at 1440, "calendar.",
"see." at 375) fixed with text-wrap pretty, measured afterwards at five widths
with none left; everything else passed (one alignment, the page’s type scale,
the same name and job idiom as section 5). On the options: phone option 2 ran
"Max · Sales Coordinator" past its column, fixed by showing the name alone on
phones in that layout; measured clean at 375 and 320.

Details, drawn from `/lab/pilot-fixes-details`, option 1 of each as built.
Board: `design-pass-site-2026-11-03-pilot-fixes-details.png`. The heading and
the six sentences were settled on 27 Oct.

1. The employee line: 1 as built, avatar, name and job (recommended: the
   idiom of section 5’s dashboard and the homepage roster) 2 avatar and name
   3 the avatar beside the job title, no line.
2. The note: 1 as built 2 shorter, "Example AI employees. Yours are named at
   kickoff." (recommended: "one for each job" repeats the grid) 3 none, which
   breaks the charter’s rule that examples say so.
3. Phones: 1 as built, six cards stacked, about two screens 2 two across, no
   sentence, one screen (recommended) 3 one column, no sentence.

Awaiting Will’s picks.
Will (4 Nov 2026): "1, 3, 2". The employee line as built (avatar, name and job), no note under the grid, phones two across without the sentences.
Built: the page passes no note and the two-across phone layout to FixesGrid.
Verified at 1440, 1280, 1024, 375 and 320, motion on and off: no overflow, no
page or console errors, no employee line past its card, no single-word last
line; the six sentences show from 640px up and not below; eslint clean. Sheet
refreshed: `design-pass-site-2026-11-03-pilot-fixes-built.png`. Section 4 is
done.

## [~] /pilot section 4 reopened: the employees do not all match their jobs (4 Nov 2026)

Will (4 Nov 2026): "why have u determined section 4 as done - theres still the
actual text, and do all the employees actually match to the text underneath
them? ie intake and retyping idk if that really matches, same as the
maintenance one". He is right. The employees were taken from the roster for
their glyphs, not their jobs, and no pairing was checked against what that
employee does elsewhere on the site. Checked against the site’s own data:
Nora · Intake reads clients’ replies against last year (finance screen), not
re-typing between systems (wrong); Emma · Maintenance books plumbers for
tenants (property screen), not handovers (wrong); Rita · Rebookings brings
back functions when their date comes round, one slice of booking admin
(loose); Vic · Margins tells the owner which jobs are priced wrong, not the
Monday report (loose); Penny · Requests chasing documents and Max · Sales
Coordinator replying to quote questions fit. Existing employees that fit
better: Hazel · Waitlist books cancelled slots from a wait list (health
screen), Kit places jobs with the tech (trades screen). And the heading and
sentences were closed on the 27 Oct pick, made before the employees existed:
the section was called done without reading its words beside what the build
added. The tidy pass checks drawing faults, not meaning, so it could not catch
this. Rule written into design-taste loop/roadmap.md. Section 4’s words and
employees to be redone together as one unit.

## [~] /pilot section 4 redone as one unit: fit check, line test, three ways (4 Nov 2026)

Will (4 Nov 2026): "Yes, redo it". The employees, titles and sentences written
together, under the rule written that morning: every employee shown does, on
the site’s own screens, exactly the job on its card. Board:
`design-pass-site-2026-11-04-pilot-fixes-redo.png`, three parts. The fit check
lists each employee against its own lines (Penny’s document reminders, Max’s
reply to Priya, Hazel filling the 2:15pm slot from the wait list, Emma booking
the plumber inside the landlord’s limit, Clara’s priced proposal and site
visit, Rose’s late-rent reminder; Kit places jobs with the tech but has no
title anywhere). The line test scores four titles a card out of 5 (Picture,
True to that employee’s work, Plain, the set’s grammar, Will’s shape): the
top line each time is used, and three drafts lose for repeating the employee
line above them ("Maintenance requests", "Function enquiries", "Arrears").
Options, drawn from `/lab/pilot-fixes-redo` with the section’s own component
and Will’s 4 Nov details: A six jobs, six offices (recommended): Missing
documents (Penny), Quote questions (Max), Cancellations (Hazel), Repairs
(Emma), Event enquiries (Clara), Late rent (Rose), each sentence written from
that employee’s work, every pairing true. B today’s six jobs matched: Penny
and Max kept, Kit as Dispatch, three new example employees (Ivy · Data Entry,
Bea · Bookings, Ned · Reports). C what they did today: A’s six with a line of
work each in its screen’s words. Tidy, on every option: no employee line past
its card, no single-word line in a sentence; titles measured too, and two
phone titles that broke a word per line at 375 fixed by 16px titles in the
two-across layout (holds at 390, 375 and 360; below 360 a two-word title
takes two lines, as the columns are 126px). The 16px applies to the page
today as well. Heading kept, Will’s own line. Awaiting Will’s pick.
Will (4 Nov 2026): "B". Today’s six jobs and sentences, each under an employee that does that job.
Built: FixesGrid’s six are Penny · Requests (Chasing), Ivy · Data Entry
(Re-typing), Max · Sales Coordinator (The same emails), Bea · Bookings (Booking
admin), Kit · Dispatch (Handovers), Ned · Reports (The Monday report); Will’s
4 Nov details kept (name and job, no note, phones two across).

Fit check (the 4 Nov rule), each card read against its employee: Penny sends
document and fee reminders on the finance screen, and the card says follow-ups
for documents, invoices and approvals go out on time; Max replies to quote
questions and books the measure and quote on the trades screen, and the card
says quotes, confirmations and updates are drafted to check and send; Kit
places jobs with the tech on the trades screen, and the card says job details
go on one screen the team can see; Ivy, Bea and Ned are new, appear nowhere
else on the site, and their titles are the card’s job by name. The heading,
"The jobs everyone hates doing.", and the label read again beside the six:
both still fit. Tidy: Bea’s first calendar glyph lit 38 of 49 dots against 16
to 23 for the other five and read as a dark block; redrawn as rings, a frame
and one marked day (23). Verified at 1440, 1280, 1024, 375, 360 and 320, motion
on and off: no overflow, no page or console errors, no employee line past its
card, no stranded word in a sentence, every title on one line from 360 up
("The Monday report" takes two lines at 320, where the columns are 126px);
eslint clean. Sheet refreshed: `design-pass-site-2026-11-03-pilot-fixes-built.png`.
Section 4 is done.
Will (16 Nov 2026): "Recommended: 1,2,2,3". Section 5’s details: the three stages kept, each queued employee says its job, support moves into the third stage’s price with the first three alone under, and on phones the dashboard comes straight after Day 14.

## [x] /pilot section 5, What comes next: the details built, done (16 Nov 2026)

Built as the component’s defaults (the page is a server component and cannot
take data from the client module): the three stages kept; each queued
employee in the dashboard says its job (Nora reads each client’s documents
against last year as they arrive, Fern flags requests outside the engagement
letter, Ray keeps every promise made to a customer, all three lines the
site’s own); the third stage’s price reads "From $25,000, with the $3,500
taken off. Support after it from $1,000 a month." with the first three alone
under; on phones the dashboard comes straight after Day 14. main merged in
first (b637b83: eight commits from other sessions, the audit form, the lead
forwarder, a security release). Tidy: stranded words below 375 ("drafted.",
"read", "first", "guide.", "month.") fixed with balanced wrapping in six places
and "14 replies read" kept together; measured at 1440, 1280, 1024, 375, 360
and 320 with none left. Verified at five widths, motion on and off: no
overflow, no page or console errors; on phones the order is Day 14, the
dashboard, Day 30; the list and dashboard sit level at 1440 (515 and 541px);
eslint clean. Sheet refreshed: `design-pass-site-2026-10-30-pilot-after-built.png`.

The claim open: the line under the stages, "The first three clients who agree
to a case study and a testimonial get 90 days of included support instead of
30." (also on /pricing as "Founding clients: ..."), comes from the 16 Sep
founding-client offer. The Proof lane (`marketing/proof/markdown/plan.md`,
live from 2 Nov 2026) gives three Adelaide accounting and bookkeeping firms
the audit and the first AI employee free for a named testimonial, with 30 days
then $200 a month or a handover, and closes when the third testimonial is in.
Both describe "the first three", on different terms. Which stands is Will’s
call; the section closes once it is settled, with /pricing changed the same
way.

Will (16 Nov 2026): "Drop it from both". The line came off section 5 (the
component's line under now defaults to none) and the "Founding clients" line
off /pricing's second rung, which now ends on the day 30 choice. Nothing else
on the site states the offer (searched src and public). Verified on /pilot and
/pricing at 1440, 1280, 1024, 375, 360 and 320: neither page says "first
three" or "founding client", no overflow, no page errors. The tidy re-measure
found one stranded word the 16 Nov check had missed, "you" alone under "Keep
it running, or take it with" at 360; the stage titles now balance, and section
5 has no single-word last line at any of the six widths. Section 5 is done.
For /pricing's own pass, not touched here: its rung titles "Your first AI
employee" and "AI operating system" leave one word on the second line at 1440,
1280, 1024 and 320.

## [x] /pilot section 6, Questions: facts and options (16 Nov 2026)

Will (16 Nov 2026): "Yes, section 6".

The brief (design-taste step 0, written from the records): the reader is an
owner or office manager of a 3 to 20 person office who has read the offer, the
sample report, the timeline, the jobs and the stages and has not booked, with
one doubt that stops the booking. The doubts on record: a person before a
commitment ("Can we catch up first?"), proof ("can you send me somewhere to
have a look at what you do"), price (the $25,000 floor put a clinic owner off,
$3,500 did not), AI writing to their clients, their clients' data, "why can't
I build it myself" (29 Oct call), and a pitch built on a problem only typical
of the industry ("you are on the wrong track for our business"). Today's eight
questions are all about the terms, about 700 words open in two columns; three
repeat /pricing and none answers data, AI writing to clients, Herbert AI
stopping or ChatGPT.

Facts: one set of twelve questions in three groups, the audit (free, nothing
to buy after, what counts as a job), the cost ($3,500, 14 days or free, the
$3,500 taken off, after day 30) and clients and data (information safe, talks
to clients on its own, change my software, Herbert AI stops, ChatGPT), each
with its source on the sheet. Every answer is checked against the services
agreement (`business/sales/services-agreement-template.md`): data with
providers hosting in Australia and never used to train an AI model (9.2),
every record the client's (7.1), a licence to the code that never ends (7.2),
the operator's manual (8.1), nothing switched off or held back (8.2). Not
drafted: "Have you done this in my field?", since the true answer in most
fields is not yet; whether the site says so is Will's call.

Options, drawn at /lab/pilot-questions (label and heading unchanged; words
are the details pass):
- Today: eight questions about the terms, all open, 1150px tall at 1440.
- A. Twelve, folded (recommended): each question one line, its answer a tap
  away, the first drawn open; 751px at 1440 and 1226px at 375, nothing cut.
- B. Twelve, open, in three groups: the audit, the cost, your clients and your
  data; 1121px at 1440, taller than today on a phone.
- C. Five, a line each: the five that stop a booking, question left and answer
  right, then "Every other question" to /faq; 767px at 1440. /faq does not
  carry the data, Herbert AI stopping or ChatGPT answers yet.

Tidy, on every option: question words left alone at 320 in A ("software?",
"ChatGPT?") balanced in A, B and C; a doubled rule where A's two lists stack on
a phone removed; curly quotes round "the $3,500 taken off"; B's type moved to
the page's 18 and 16px. Measured at 1440, 1280, 375 and 320: no overflow, no
errors, no single-word line in A, B or C. Sheet:
`design-pass-site-2026-11-16-pilot-questions.png`.

Found while checking, for Will: the services agreement says Herbert AI keeps
ownership of the underlying code (7.3, the client gets the licence in 7.2) and
hosts a build on its own accounts while support runs (7.4). Three live lines
say otherwise: /faq "Who owns the code and data? You do. Builds run on your
own systems", /pricing "You own what gets built ... An AI operating system
runs on your own systems from day one", and /pilot section 5's third stage,
"on your own systems". The options are worded to the agreement.

## [x] /pilot section 6, Questions: built, details applied, done (21 Nov 2026)

Will (21 Nov 2026): "A, folded".

Built: the twelve questions moved into `components/site/pilot-questions.js`,
which renders them as native details elements (no script, nothing moves) and
feeds the page's FAQPage data from the same list, so the two cannot drift. Two
runs of six from laptop width, one list on phones, the first question open as
drawn in the pick. Verified on /pilot at 1440, 1280, 375 and 320, motion on and
off: no overflow, no page or console errors, no word alone on a line; twelve
questions shown and the same twelve in the FAQPage data; one open on load; a
click on "Is my clients’ information safe?" opens it and turns its plus to a
minus. Sheet: `design-pass-site-2026-11-21-pilot-questions-built.png`.

Checked against the words around it (the 4 Nov rule): the jobs in "What counts
as a job worth handing over?" are section 4's four, the 14 days, the $3,500
taken off within 60 days and the $200 at day 30 match the timeline and section
5, and the written report in two business days matches the hero. One word
differs: the day 30 answer says "your own accounts" (the agreement's word) and
section 5 says "your own systems"; it waits on the ownership and hosting call
in the 16 Nov entry.

Details, five, three ways each at /lab/pilot-questions-details, drawn from the
section's own component (props added for the lab, the page uses the defaults):
1. The heading, with the page's labels and headings read as a set and a line
   test of 32 (Lines register): 1 Before you book. (as built, recommended: it
   hands to section 7's "Ready?"), 2 What’s the catch? (2.5 of 5), 3 Before you
   give it 45 minutes. (3 of 5, two lines).
2. Open on load: 1 the first open (as built), 2 all closed (recommended: the
   runs end level), 3 every answer open on laptops, folded on phones.
3. The sign: 1 plus and minus (as built, recommended), 2 a chevron, 3 plus and
   minus in a ring.
4. Order and runs: 1 two runs of six (as built, recommended), 2 the three runs
   under their names, 3 one column.
5. Phones: 1 twelve rows (as built, recommended), 2 three rows and the other
   nine behind one fold, 3 questions a size down.
Tidy: measured at 1440, 1280, 375 and 320, clean. Sheet:
`design-pass-site-2026-11-21-pilot-questions-details.png`.

Will (21 Nov 2026), on the five details: "Yep, recommended". That is 1, 2, 1,
1, 1: the heading "Before you book." kept; every question closed on load, so
the two runs end level; plus and minus; two runs of six; twelve rows on
phones. Only detail 2 changed the build (the component's `open` now defaults
to none). Verified on /pilot at 1440, 1280, 375 and 320, motion on and off: no
overflow, no errors, no word alone on a line, none open on load, twelve shown
and twelve in the FAQPage data, a click opens a question and turns its plus to
a minus. Sheet refreshed: `design-pass-site-2026-11-21-pilot-questions-built.png`.
Section 6 is done.

## [ ] Open after 21 Nov 2026: fewer pages, and one claim

Two things Will raised or left open as he closed the session that did section
6. Neither is acted on.

1. Fewer pages. Will (21 Nov 2026): "I think we need to reduce the number of
   pages I have on my site. I think I have the home page, how it works, and
   then FAQ. Like what gets built, industries. I don't think I need an
   industries or a what gets built page. I think I need to do a real tidy up."
   He named /industries (and its /industries/[slug] pages) and /services (what
   gets built) as not needed, and the home page, /pilot (how it works) and /faq
   as the ones he thinks of. Not settled: /pricing, /work, /about, /contact,
   /start, the three footer SEO pages and the /lp/* and /demo/* pages were not
   mentioned. It is a direction, not a decision: the next session settles the
   list with him first (every route in `src/app/**/page.js`, what each is for,
   what links to it, what search traffic it has), and only then removes
   anything. Retiring a route means a redirect in `next.config.mjs`, and the
   route out of `seo-routes.json`, `public/llms.txt`, the header and footer
   links and `schema.js`. The homepage's Industries section and the charter's
   eight-section list both point at the industry pages, so they are part of the
   same call.
2. Who owns the code and where it runs (first raised 16 Nov, unanswered). The
   services agreement says Herbert AI keeps ownership of the underlying code
   (7.3; the client gets a licence that never ends, 7.2) and hosts a build on
   its own accounts while support runs (7.4). /faq ("Who owns the code and
   data? You do. Builds run on your own systems"), /pricing ("You own what gets
   built ... An AI operating system runs on your own systems from day one") and
   /pilot section 5's third stage ("on your own systems") say otherwise.
   Section 6's answers follow the agreement ("your own accounts").
   Recommended: the three lines change to match the agreement.

/pilot itself: section 7 (Back up to the form) has had no options or details
pass, and the page's phases 4 to 6 (whole page, phones, words and claims) have
not run. The preview branch holds everything since 16 Nov (section 4 set B,
section 5's details, the first-three offer dropped, section 6) and has not
been merged to main.

Will (22 Nov 2026): "Do this task here: 'Website tidy-up: settle which pages
stay'". The inventory (all 25 page files, what links to each, Search Console's
last three months, where the cold emails and ads point) and the recommended cut
are in `site-tidy-2026-11-22.md`. Recommended: keep the home page, /pilot (with
the sample audit and its thanks page), /pricing, /about, /faq, /privacy and the
/demo pages the cold emails use; remove /services, /industries and its four
pages, /work and its two examples, /start, /contact, the three old search pages
and the three paid landing pages, each with a redirect; the lab goes when the
rebuild ships. Nothing removed; waiting on Will's word on the list.

## [x] The page list settled and the cut made (22 Nov 2026)

Will (22 Nov 2026), on the inventory and recommended cut: "Yes, cut as listed".

The site went from 25 page files to 10 on `preview/runs-itself`: the home page,
/pilot with its sample audit and thanks page, /pricing, /about, /faq, /privacy,
the /demo page the cold emails use, and the lab's two files until the rebuild
ships. Retired with a 308 each: /services, /industries and its four pages,
/work and its two example pages, /ai-receptionist, /web-design-adelaide,
/google-ads-adelaide, the three /lp pages and /start/thanks to the home page;
/start and /contact to the audit form. The redirects name exact paths, because
`public/work` holds images served under /work/. The header is How it works,
Pricing, About, on laptops and in the phone menu; the footer's two columns
shortened and its row of old search links went. `seo-routes.json` and
`llms.txt` list the six organic pages. Links that pointed at a retired page
were changed where they sat: the FAQ's "get in touch" is the email address,
/pricing lost "Start a project", /about's two work cards are plain cards and
its last section carries the email address, the audit form's thanks page lost
"See what gets built". Four components only the retired pages used were
deleted.

Checked: the production build lists exactly the kept pages; a crawl of every
internal link on the kept pages found none that redirects or fails; all
eighteen retired addresses return 308 to the right place; images under /work/
load; the sitemap lists six pages; every kept page at 1440 and 375 has no
overflow and no page or console errors. What was left alone is listed at the
foot of `site-tidy-2026-11-22.md` (four components unused before the cut, the
retired pages' files in `public/`, /demo/brokers returning 404 since before
the cut, the ownership wording still unruled on, the sample audit not in the
sitemap).

The phase 7 plan changes with it: the industry pages on new slugs, an AI
Employees page and a Herbert Reach page are no longer planned. What remains is
/pilot's section 7 and whole-page passes, then /pricing, /about and /faq.

## [x] Merged to main and live (22 Nov 2026)

Will (22 Nov 2026): "Yes, merge". main fast-forwarded from 43a0731 to 55893f3
(18 commits: /pilot section 4 set B, section 5's details, the first-three
offer dropped, section 6, the page cut). Production picked it up in about half
a minute. Checked on herbert-aisolutions.com: the crawl of every internal link
on the kept pages found none that redirects or fails; all eighteen retired
addresses return 308 to the right place; the sitemap and `llms.txt` list the
six pages; /pilot serves the twelve folded questions and no first-three line;
the header is How it works, Pricing, About; `site-check.py` reports 6 of 6
pages clean at 1440 and 375. IndexNow pinged, 200 for 6 URLs. The lab is still
live on production until phase 8.

## [x] Ownership and hosting wording matched to the services agreement (22 Nov 2026)

Will (22 Nov 2026): "Yes, match it". First raised 16 Nov. The agreement
(`business/sales/services-agreement-template.md`): every record belongs to the
client (7.1); once the build fee is paid the client gets a licence to use, copy
and change the code that never ends (7.2); Herbert AI keeps ownership of the
code (7.3); the build runs on Herbert AI's accounts while it looks after it and
is moved onto accounts in the client's name with the manual when that ends
(7.4); nothing is switched off or held back (8.2).

Six places said otherwise, one more than the five named to Will: the home
page's How it works row also listed "Your business owns it".

- Home, step 3's facts: "Your business owns it" is now "Your data stays yours";
  the step's body lost "and your business owns it".
- /pilot section 5: day 30 reads "moved onto your own accounts with a written
  guide" (was "systems"), and the third stage reads "The next AI employees join
  the same dashboard, priced after the audit." (was "..., on your own systems,
  priced after the audit.").
- /pricing: the first AI employee's line says "your own accounts"; the AI
  operating system's line lost "and your business owns"; "Any lock-in?" now
  reads "None. Your data is yours, and once a build is paid for you get a
  licence to its code that never ends. While Herbert AI looks after a system it
  runs on Herbert AI's accounts. When that ends it is moved onto accounts in
  your name, with a written guide to how it works. Nothing is switched off or
  held back."
- /faq: "Who owns the code and data?" now reads "Your data is yours: every
  record the system reads or stores belongs to you. Herbert AI keeps ownership
  of the code, and once a build is paid for you get a licence to use, copy and
  change it that never ends. While Herbert AI looks after the system it runs on
  Herbert AI's accounts, hosted in Australia. When that ends it is moved onto
  accounts in your name with a written guide, and nothing is held back."; the
  lock-in answer ends "Retainers are month to month, and when one ends the
  system is moved onto accounts in your name with a written guide."; the first
  answer lost "and you own what gets built".
- /about: the description and the intro lost "and you own what gets built";
  "No lock-in." now continues "Your data is yours, and you get a licence to the
  code that never ends."
- `llms.txt`: the AI operating system line and "Who owns what gets built?" say
  the same.

Checked at 1440, 1280, 1024, 375, 360 and 320 on the home page, /pilot,
/pricing, /about and /faq: none of the old lines is left in the pages or in
/faq's and /pricing's structured data, the new lines are present, and /pilot
section 5 has no word alone on a line. On `preview/runs-itself`; live once
merged.

Seen while checking and left for those pages' own passes, all already on
production: /about and /faq run off the side at 320 (37px and 10px), and the
home page's How it works facts leave a word alone on a line at several widths
("figures", "sent" at 1440).

Will (22 Nov 2026), shown the new lines: "Yes, merge". main fast-forwarded
from 55893f3 to d3bb3fb, which also took another session's one-line change
live (968e07b, Will's LinkedIn address in the structured data). Production
served it within a minute. Checked on herbert-aisolutions.com: none of the old
ownership lines is left on the home page, /pilot, /pricing, /about, /faq or
`llms.txt`; each new line is present; `site-check.py` reports 6 of 6 pages
clean at 1440 and 375; IndexNow pinged, 200 for 6 URLs.

## [x] /pilot section 7, the close: brief and options (22 Nov 2026)

Will (22 Nov 2026): "Yes, section 7".

Brief: the reader has read all of /pilot (7,320px on a phone, from the form at
the top through the twelve questions) and not booked. The anchor link jumps to
the form instantly, so the question is what the page ends on. Today it ends on
a one-line text link, "Ready? Book your free AI audit", and the footer's Talk
column links to the form again. Bounds: the marketing-site register's rule
(Will, 10 and 12 Oct 2026, on the home page): the black audit button at the
hero and at the end, a text link between. /pilot's hero carries the form, not a
button, and its end today is a text link, so the page breaks the rule at both
ends. The home page ends on the form in a dark band. The audit form's field ids
are fixed, so a second copy on one page needs a prefix. The words are the
details pass, with a line test.

Options, drawn at /lab/pilot-close as the page's end (the questions above, the
real footer below; the footer got two lab-only props, `always` and `paper`):
- Today: the text link, 167px.
- A. The button (recommended): "Ready?" beside the black button in the hero's
  words, "Book a free AI audit", jumping to the form; 213px at 1440. The
  register's rule.
- B. The form again: the home page's dark close band with the form; 503px at
  1440, 803px at 375. Two forms on one page, the home page's own ending, ids to
  prefix.
- C. No close: the questions end the page, the footer's link is the way back.

Tidy at 1440, 1280, 375 and 320: no overflow, no errors, no word alone on a
line. Sheet: `design-pass-site-2026-11-22-pilot-close.png`.

## [x] /pilot section 7, the close: built, details applied, done (22 Nov 2026)

Will (22 Nov 2026), asking what happens after the form is sent: "if they fill
in their name, business name, email, phone number, and then they click book a
free AI audit, does it take them to a larger form ... Or I guess they just fill
in their details, so then I can call them and then they tell me what about
them. Yeah, do B." Answered from the code: no second form. The submit goes to
Web3Forms (Will's email) and to the engine's leads page by `/api/lead` (the
business name and any job typed reach it as answers), and the visitor lands on
/pilot/thanks, which says Will calls the same day to set a time.

Built: the close is `components/site/pilot-close.js`, the home page's dark band
with the form, heading "Ready?" and label "Book the Audit" as drawn. The audit
form takes an `idPrefix` (the end copy uses `end-`) so the two forms on /pilot
keep unique ids; its subject line reads "/pilot (end)" so Will can see which
form a lead used. Verified on /pilot at 1440, 1280, 375 and 320, motion on and
off: no overflow, no errors, no word alone on a line; two forms, no id used
twice, every label points into its own form, a click on either form's Email
label focuses that form's field; the two forms send the same hidden fields but
the subject; the home page's form ids unchanged. The end form asks four fields;
the first form also requires the job box. Nothing was submitted. Sheet:
`design-pass-site-2026-11-22-pilot-close-built.png`.

Details, four, three ways each at /lab/pilot-close-details, drawn from the
section's own component with the real footer:
1. The heading, with the page's labels and headings as a set and a line test
   of 33: 1 Ready? (as built, 1 of 5), 2 Got a job eating your time and money?
   (recommended, 3.5, Will's own home page close, and it answers the first
   section's line), 3 What's eating your week? (3).
2. The label: 1 Book the Audit (as built, recommended, title case per the
   charter), 2 none, 3 Book the audit (the case /pilot's other labels use).
3. The fields: 1 four (as built, recommended, from Will's own words), 2 five
   with the job box as in the first form, 3 the job box optional (the form
   gained a `message="optional"` mode for this).
4. The ground: 1 the dark band (as built, recommended), 2 paper, 3 paper laid
   out like the first section with its terms.
Tidy: the job box's label left "doing?" alone at 375, in the first form too;
it now wraps balanced. Measured at 1440, 1280, 375 and 320, clean but for 4.3's
terms. Sheet: `design-pass-site-2026-11-22-pilot-close-details.png`.

Found while checking, for /pilot's later passes (not fixed here):
- Phones (phase 5): the first section's three terms leave a word alone on a
  line, "report" at 375 and "obligation", "runs" and "report" at 320.
- Words (phase 6): five of /pilot's labels are sentence case ("What you get
  back", "The timeline", "What it fixes", "What comes next", "Questions")
  against the charter's title-case rule (Will, 13 Oct 2026).

Will (22 Nov 2026), on the four details: "Got a job, eating your time and
money. I think we make it find the job, eating your time and money ... the
label. Yep, book the [audit] as one, yep. Detail 3 as built, yep. Detail 4 as
built, yep. Can we have the ready thing centered with the form? Or it's not
gonna be ready now. It's gonna be find the job, eating your time and money. But
can we have that centered?" So: the heading is the first section's own line,
"Find the job eating your time and money." (line 3 of the test, not the
recommended line 2), so /pilot opens and closes on it; label "Book the Audit",
four fields and the dark band as built; and the heading block centred against
the form on laptops (was aligned to its foot). Verified on /pilot at 1440,
1280, 375 and 320, motion on and off: no overflow, no errors, no word alone on
a line; the heading block and the form share a centre line at 1440 and 1280
(0px apart), and stack on phones; the two forms check out as before. Sheet
refreshed: `design-pass-site-2026-11-22-pilot-close-built.png`. Section 7 is
done, and with it every section of /pilot.

Also from Will on the same message: "Doing these design passes, it's hard to
map the recommended 2, 1, 1, 1." Written into design-taste `loop/roadmap.md`
(step 5): a details recommendation names each pick in words beside its detail,
in the question and on the buttons, never a bare string of numbers
(claude-skills 9f9e984).

Will (22 Nov 2026): "Yes, merge". main fast-forwarded from d3bb3fb to dc195ee;
production served it in about half a minute. Checked on herbert-aisolutions.com
in a browser at 1440 and 375: two forms on /pilot, their subjects "/pilot" and
"/pilot (end)", no id used twice, the close's heading and form on one centre
line at 1440, no overflow; `site-check.py` 6 of 6 pages clean; IndexNow pinged,
200 for 6 URLs. Every section of /pilot is live.

## Hands-off pass (from 22 Nov 2026)

Will (22 Nov 2026): "Can you just do your own design pass and pick the
recommendations for each page? And now that I've said a bit about like business
doc language and I've made my interface writing style now, yeah, you just
automate the design pass and choose the recommendations, and then I'll see."
The mode is written into design-taste `loop/roadmap.md` ("Hands-off mode",
claude-skills 7c35490). Every pick below this heading is Claude's, made under
that word, and none is in Will's words. Nothing in it is merged to main without
him. Scope found by the audit: /pilot's phases 4 to 6, then the six pages still
in the May register (/faq, /pricing, /about, /pilot/sample-audit, /pilot/thanks,
/privacy).

### [x] /pilot phases 4 to 6: whole page, phones, words (hands-off, 22 Nov 2026)

Whole page at 1440x900: the seven sections read in order on one paper ground
with the dark close; each shows part of the next except section 5 (926px), which
shows the product at size and so may fill a screen (register, 20 Oct). The
closing heading repeats the first section's on purpose (Will, 22 Nov). Nothing
changed.

Phones, measured at 1440, 1280, 1024, 375, 360 and 320 (a word alone on a line,
overflow, errors). Found and fixed at the cause:
- Hero terms: three 95px columns left "report" and "runs" alone. Picked: below
  640px the terms are a row each, the figure left and its line right; three
  columns from 640px. Weighed: balanced wrapping (still leaves one word a line
  in a 95px column) and smaller type (below the page's 14px). Close call: the
  three-column terms were part of the hero Will picked on 22 Oct.
- Timeline titles: "The free AI audit" and "Your written report" split at 1024.
  Picked: 20px between 1024 and 1280, 24px above, and balanced wrapping.
- Sample sheet: the title, the job rows and the total wrap balanced ("letter",
  "practice." and "job." were alone at 375 and 320).
- What it fixes: "The Monday report" did not fit a half column at 320. Picked:
  one column below 360px.
- What comes next: "Skip" wrapped alone under Approve at 320. Picked: Edit and
  Skip wrap as a pair.
- The form's job box cut off its example text on phones. Picked: 150px tall
  below 640px.
After: none at any of the six widths.

Words: the five sentence-case labels are title case, the charter's rule (Will,
13 Oct): "What You Get Back", "The Timeline", "What It Fixes", "What Comes
Next" ("Questions" and "AI Audit" already were). The names are the ones Will
kept on 22 Oct; only the case changed. Claims and links re-read: every figure
is a published price or the example practice's, the data and hosting lines match
the agreement (22 Nov), #book and #form resolve.

### [x] Shared parts, header and footer (hands-off, 22 Nov 2026)

`components/site/kit.js` holds the label, the two heading sizes, the section
and the text link every page is now built from, the same ones /pilot settled
with Will. `components/site/audit-close.js` is the close: the dark band with
the form. Picked: every page ends on it (Will picked the form at the end for
the home page on 20 Oct and for /pilot on 22 Nov), under the home page's line,
"Got a job eating your time and money?", with /pilot keeping its own. Weighed:
a plain black button at the end of the inner pages (the register's older rule)
and no close. The header and footer are on the paper ground on every page; the
phone menu is in Geist on paper; the header's audit button is off the home
page, /pilot and the thanks page only. The policy page has no close.

### [x] /faq (hands-off, 22 Nov 2026)

Brief: reached from the footer and from AI search by someone after one answer;
thirteen general questions, open in cream cards; no search impressions in three
months. Picked: the thirteen folded the way /pilot's are, one idiom for
questions across the site (weighed: today's open cards; folding the page into
/pilot, which Will ruled out by naming /faq as a page to keep). Heading "What
owners ask." for "Common questions. Straight answers." (a mirrored pair). No
intro; "Email a question" under the list. Answers rewritten as plain facts: the
five industries, the software line as /pilot's, ownership as the agreement,
"Is there any lock-in?" for "Are there contracts or lock-in?" (a build has an
agreement), "Where is Herbert AI based?". The FAQPage data reads the same list.
Close calls: the new heading, the reworded contracts question.

### [x] /pricing (hands-off, 22 Nov 2026)

Brief: reached from the menu, the home page's "See how it's priced" and /pilot
by someone checking the price before giving time; the $25,000 has put an owner
off, $3,500 has not. Picked: the four prices as steps in the home page's How It
Works form, starting on the first screen (weighed: today's numbered rows on a
second screen; a row of four price tiles above the detail, which says each
price twice). Heading kept, the line under it cut to two facts, no button in
the first section (the header's is on the same screen). The seven money
questions folded under "What you pay, and when."; "What does $3,500 get me?",
"When do I pay?", "Is there any lock-in?". Step 3's last line ends at "you are
told so". 3,005px at 1440, from 4,314. Close calls: the new H2, and the kept
heading's two beats.

### [x] /about (hands-off, 22 Nov 2026)

Brief: opened by someone who arrived from an email, LinkedIn or a referral to
check the person is real. Picked: who builds it, why one builder, recent work,
the close (weighed: keeping the three steps with prices, which the home page,
/pilot and /pricing already carry; a photo tile, with no photo to put in it).
The "W" tile is gone and the page takes a real photo when `FOUNDER_PHOTO` is
set. "You deal with the person building it." for "No agency. No template." (a
mirrored pair), its paragraphs as plain facts, with the agreement's written
guide added as the answer to "you are one person". The sentence pointing at
the services page's phone demo went with that page. Recent work as two plain
rows, the brokerage first. The email address under the introduction. Close
calls: the steps cut, the new heading, the brokerage row no longer saying
"Currently building".

### [x] /pilot/sample-audit, /pilot/thanks, /privacy (hands-off, 22 Nov 2026)

The sample report: drawn as the document itself on a white sheet, in the
sections and voice of the report Herbert AI sends
(`business/sales/audit-report-template.md`, the Business document register):
Purpose, Findings, Recommendation, Further Options, Assumptions, Next Step,
Contact. "The next twelve months" is Further Options, "the pilot" is "the
first build", "Scoped" is "Priced after the first build", and every figure is
unchanged. Close call: /pilot's own sheet still heads its table "Where the
time goes" with "Job" and "Who does it" (Will's 22 Oct pick), where the report
now says Findings, "Task" and "Performed by".

The thanks page: "Your request is in." for "Got it. Talk today.", third person,
"Check your email for a confirmation.", no header button. Close call: the
heading.

The privacy policy: the Business document register, "Privacy Policy" for "Your
data, plainly.", no close. Two statements brought up to date: one form now (the
audit request), and no page-view count of its own (removed 3 Nov). Close call:
the forms paragraph's account of the engine (an AI model sorting the request,
a reply by email or text) was carried over and not re-checked against the
engine.

### [x] Home, and what was left (hands-off, 22 Nov 2026)

Home: wrapping only (How It Works' heading, facts, titles and prices, the AI
Employees and Operating Systems headings, the line under the hero), and the
close is the shared band, so its heading is now centred against the form as
Will asked for on /pilot (close call: it sat at the form's foot). Not changed:
the hero's headline puts "itself." on a fourth line at 1440; the hero is
locked, so it is listed for Will.

Removed with the last pages that used them: `RevealOnScroll`, and `Eyebrow` and
`AuditButton` from shared.js. Bricolage and the serif are no longer preloaded
(one lab drawing still uses Bricolage). /pilot/sample-audit is in the sitemap.

Checked: the production build lists the same ten routes; a crawl of every
internal link found none that redirects or fails and all eighteen retired
addresses still redirect; every page at 1440, 1280, 1024, 375, 360 and 320 has
no overflow and no page or console errors; no word alone on a line in the new
pages but the report's contact address, which is on its own line on purpose.
Review sheets, one per page: `design-pass-site-2026-11-22-review-*.png`.

Still open after this pass: Will's review; phase 8 (the walkthrough, removing
the lab, the merge on his word).

## [x] Product Demo: in the home page hero and on /demo (3 Dec 2026)

Will, 3 Dec 2026, on where the two minute demo video lives: "I just want people
to be able to play the video from wherever they see it ... I don't want them to
have to go to another page", then "Yes, build both" to a section on the home
page and a page at /demo with the video in its own player. Built on
`preview/demo-video` for his review. Nothing is on main.

What it is. A 1:46 walkthrough of an operating system built for a finance
business, in Will's own voice: the board of files, one file, the chase emails,
the week's review and the statement reader. It is the video the 100 day plan's
second reply links to (`marketing/proof/markdown/replies.md` in the files
repo), so /demo is the link that goes in a message and the home page section is
for a visitor who is already on the site. Who opens it: a finance firm's owner
sent the link, and anyone reading the home page.

The facts that bound it. A website link never plays inside the LinkedIn feed or
an email; only a video uploaded to LinkedIn does. So the page's job is to play
it in place once someone is on it, and its share card's job is to look like a
video. The app in the video is drawn for a 1440 wide screen, so it is small in
any column; the cut made for the site is the app alone with no backdrop, which
shows it a third larger than the framed cut in the same space.

Picked by Claude for the preview, the hands-off way (22 Nov 2026); Will's review
may change any of it:

- Placement: after Operating Systems, before Products. That section shows five
  systems as screens; this one shows one being used.
- Layout: Operating Systems' own, the product on the left in the site's product
  window and a list on the right, filling the screen at 1440 by 900 (measured:
  the section is 900 tall).
- Label "Product Demo", heading "A finance office's system, in two minutes.",
  one line under the player: "Built for a finance business around how its
  office already works, and connected to the software it uses." No example
  label, as on Operating Systems (17 Oct 2026) and as Will asked of the demo
  itself (2 Dec 2026).
- The list is the video's five parts with their times (The board, One file, The
  chase emails, The week, The reader). Pressing one plays from there, and the
  part playing is marked the way the selected industry is.
- The player: a poster and a "Play the demo 1:46" button in the hero button's
  style; nothing loads until it is pressed; it plays in the page on phones;
  captions are in the file and off until asked for.
- /demo: the same player under the same heading at section size on one line, so
  the whole player is on a laptop's first screen, then the shared audit close.
  Not indexed, not in the sitemap or the header, like /demo/[industry], so the
  site stays the six pages settled on 22 Nov 2026. Its share card is the board
  with a play button over it.

Checked on the local preview at 1440 by 900 and at 375: plays with sound, each
part jumps to its place and is marked, no sideways scroll, no console errors.

Round two, the same day. Will, on the preview: "we need to fix the word a
finance office's system in 2 minutes", then "Maybe we have that for on my
homepage. The first thing where it says today 5 example businesses ... We have
the demo there." So:

- The hero plays the demo where the example board was, in the same product
  window, with "A system built for a finance business" under it where the link
  to the accounting demo was. The player keeps its 16 by 10 shape at the foot of
  the row, so its bottom edge stays level with the audit button (measured at
  1440 by 900: both end at 684). The board's file stays, unused, until Will
  signs this off.
- The separate Product Demo section is gone from the home page, since the hero
  now plays the same video.
- /demo's heading is "A system built for a finance business.", the words of the
  reply that sends someone there ("a system I built for a finance business").

Checked locally at 1440 and 375: the hero plays with sound, no sideways scroll.

Merged to main on Will's "Yes, merge it" (3 Dec 2026), after he saw the second preview. When he
signs it off the charter's home page list gains the section. Files:
`components/site/DemoVideo.js`, `app/demo/page.js`, the section in
`app/page.js`, `public/video/`. The video is made by
`code/broker-hub-demo/video` in the files repo (`compose.py --bare`).

## [x] Interface words on /demo, and How It Works in the header (4 Dec 2026)

Will (4 Dec 2026): "can you apply the interface writing style to my product
demo page? And also the on my actual homepage, how it works, can you capitalize
the I and the W?", then "why was this not applied when you initially built it?"

Why it was missed: the Interface register (writing-style, 22 Nov 2026) was
written for the screens of an app, and /demo was built on 3 Dec as a site page,
so its words followed this charter (sentence headings, sentence-case list rows)
and the register was never loaded. The charter now routes any page that shows
the software to the Interface register ("Pages that show the software take the
Interface register").

Changed:
- Header (laptop and phone menu), footer, the FAQ answer that names the page
  and /pilot's breadcrumb: "How it works" is "How It Works".
- /demo: the heading is "A System Built for a Finance Business" (Will's words,
  Title Case, no full stop); the tab is "Product Demo"; the share card's title
  matches the heading.
- The player (/demo and the home page hero): the button is "Play demo"; the
  five parts are named as the app names its screens, in Title Case: Pipeline
  Board, Client File, Chase Emails, This Week, Reader.
- /demo: the grey line under the player ("Built for a finance business around
  how its office already works, and connected to the software it uses.") is
  gone, by the register's grey line rule; it repeated the heading.

Checked on the local preview at 1440, 1280, 1024 and 375: no sideways scroll,
no console errors, the heading on one line on laptops. At 1024 "Pipeline Board"
and "Chase Emails" take two lines in the narrow parts column.

Not done, for Will's word: /demo/[industry] (built 15 Sep, before the register
existed) has not had the Interface pass, and the broker-hub-demo app the video
is cut from still has sentence-case headings ("This week", "Pipeline report",
"Needs you"), which the video shows; changing those means cutting the video
again.

Then (4 Dec 2026), Will on /demo: "free AI audit. Audit should have a capital
A as well in the top thing". The header's button (laptop and the phone menu)
is "Free AI Audit", a name like the page names beside it. Buttons that start
with a verb ("Book a free AI audit" in the form, the hero and the footer) stay
sentences, by the Interface register's button rule.

## [~] Will's pass of the questions, /pricing and /about (from 4 Dec 2026)

Will, 4 Dec 2026: "I want to do a proper design pass of my questions thing",
"Is there a question where can't I build this myself", "a design pass on ...
the pricing and the about page", and "the top banner thing, the words are
centered for pricing and about, but on how it works and the home page, they're
on the right side". This is phase 7 done with Will picking, over the hands-off
picks of 22 Nov. Order: the header (site-wide, so first), the questions, then
/pricing and /about section by section, each with a brief and three options.

### [x] The header: where the page links sit (options and pick 4 Dec 2026)

Found: the "words" are the header's three page links. The header spreads the
logo, the links and the Free AI Audit button across the bar; on the home page
and /pilot the button is left off (detail 8, 10 Oct 2026), so the links slide
to the right edge, and on every other page they sit in the middle. They jump
between pages.

Sheet: `design-pass-site-2026-12-04-header.png` (from the .html beside it),
each option drawn as the home page's header above Pricing's at 1440.
- A. Centred everywhere: the links fixed in the middle; nothing on the right
  of the home page and /pilot.
- B. Beside the logo everywhere: the links fixed just after the logo; the
  button on the right where there is one. Recommended: the links never move,
  and a header without the button does not look like something is missing.
- C. The button on every page: the same header everywhere; undoes the 10 Oct
  pick, with two audit buttons on the home page's first screen.

Pick: B. Will: "do beside the logo". Built in Header.js: the links sit 44px
after the logo, the button and the phone menu button are pushed to the right
edge. Checked at 1440 (the links start at 278px on the home page and on
/pricing), 768 (links and button fit, no overflow, header 76px) and 375 (the
menu button on the right edge), no console errors. Rule written into
design-taste `registers/marketing-site.md`.

### [x] The questions: what is asked (facts, pick and build 4 Dec 2026)

There is no "Couldn't I build this myself?" question on any page; the nearest
are /pilot's "Couldn't I just use ChatGPT?" and /faq's "Do I need any technical
knowledge?". Three lists exist: /pilot (12, in pilot-questions.js), /pricing
(7) and /faq (13). Six questions are asked on two pages with different answers:
"Why is the audit free?", "Do I have to buy...", "What does $3,500 get me?"
(/pilot and /pricing), "Will it talk to my clients on its own?", "Do I have to
change my software?" (/pilot and /faq) and "Is there any lock-in?" (/pricing
and /faq). A reader who opens two pages reads two answers, and the FAQPage data
on two pages says two things.

Proposed, for Will's word: one list of questions in one file, each asked once
and answered once, with each page showing the ones for its job and /faq showing
them all; and "Couldn't I just build this myself?" in place of the ChatGPT
question, so /pilot keeps two level runs of six:
"Some of it, yes. ChatGPT does what it is asked, when someone asks it, and an
automation app can copy details from one place to another. An AI employee is
set up once for one job, works with the software you already use, and does it
every day, with someone on your team okaying what it sends. If a job is simple
enough to set up yourself, the audit says so."

Will on the draft (4 Dec 2026): "we say yes, you can build ... but we need to
gear it in terms of the technical expert", "owners can build a tool, but they
don't know where their team's hours actually go or what's worth building",
"Throw some like technical terminology in there", "their time, how long it
would take them to build it. They don't know how to do it exactly". He also
said "mine is 100% reliable"; the answer does not say that, since the services
agreement does not warrant a build will run without interruption or error, and
the objection handler's rule for a technical buyer is to say what is in place.
The technical lines are the pilot run sheet's steps
(business/sales/pilot-build-runsheet.md): the test set from past cases, the
shadow run with nothing sent, spend limits, the kill switch, the action log and
monitoring. Built on /pilot in place of the ChatGPT question, so the two runs
stay six and six:
"Yes, you could build a tool, and a first version takes a weekend. What is hard
to see from inside the business is where your team's hours actually go and
which job is worth building, and the audit works that out. Then the build:
tested against your own past cases, run beside your team with nothing sent
until its drafts match theirs, and switched on only with spend limits, an off
switch, a log of every action and monitoring in place. That is most of the
work, none of it shows in a first version, and here it takes 14 days."

One list: Will asked whether it meant the same list at the bottom of every
page; no, one file with each question answered once, each page showing its
own. Will: "yes, do the one file". Built: `components/site/questions.js` holds
all 26, each page names the ones it shows (/pilot its twelve, /pricing its
seven money questions, /faq all 26 in two runs of thirteen: the business and
getting started, then money, data and what happens after). The six repeats
merged, keeping the facts of both answers:
- "Why is the audit free?": the report within two business days, a price for
  the first AI employee if there is a job worth building, told so if not.
- "Do I have to buy anything after the audit?": /pilot's answer; the question
  names the audit, since "after it" reads oddly on /faq.
- "What does $3,500 get me?": /pricing's, with the walkthrough and the list of
  next jobs.
- "Will it talk to my clients on its own?": /pilot's, then /faq's after-hours
  receptionist line; "clients" over "customers", as the rest of the list says.
- "Do I have to change my software?": /faq's, with the calendar line.
- "Is there any lock-in?": month to month, the licence that never ends, the
  data yours, the move onto the client's accounts with a written guide,
  nothing held back.
A script compared each page's old list with the new one: only those six
changed, and no question appears twice. The FAQPage data is now on /faq alone,
with all 26: Google asks for a question shown on several pages to be marked up
once, and /pilot's twelve are all on /faq. Checked at 1440 (/faq's two runs end
level, 13 and 13) and 375, no overflow, no errors. /faq at 26 questions is a
candidate for the layout round of the pass (named runs, or a search).

### [x] "45 minutes" out of the site (4 Dec 2026)

Will: "can we remove this talk about 45 minutes? ... Let's just say a meeting
auditing your business or something. Like this 45 minutes thing just looks
stupid." Every place the site gave the audit's length now says a meeting: the
home page's line under the hero button ("A meeting on where your office hours
go"), /pilot's hero term ("1 meeting", "On how your business runs") and its
timeline's first stop ("One meeting"), the How It Works facts and body
(shared.js), /pricing's first step, the questions, the thanks page ("the audit
meeting"), /demo/[industry]'s close, /pilot's search and share descriptions,
the business's structured data and llms.txt. The phone column for /pilot's hero
terms went from 88px to 112px so "1 meeting" does not run into its line. Left
alone: a demo email's "It takes about 45 minutes" (a measure-up visit) and a
demo board time, which are not the audit.

### [x] /pricing section 1, the prices: brief, options, build and details (4 Dec 2026)

Will: "I need to do a design pass of the pricing and about page." /pricing
first, one section at a time. The page today: the label, "The audit is free.
The rest is fixed.", the line under it, the four steps as rows; then the money
questions; then the audit form.

Brief: the page an owner opens to see what it costs before giving an hour to
the audit, reached from the header, the home page's "See how it's priced" and
the questions on How It Works. The reader runs a 3 to 20 person business,
finance firms first under the 100 day plan, and comes with "what will this cost
me" and "what is the catch". On record: the $25,000 floor put a clinic owner
off on the 29 Oct call and the $3,500 did not; the 16 Sep decision to publish
the prices, smallest first, stands. What an owner says yes to first is the
audit, then the $3,500 AI employee; the operating system is priced after the
audit, with the owner told if the saving would not cover it.

The question: how the four prices sit, so the first step reads free, the
second $3,500 fixed, and the $25,000 as a later step rather than the ask.
Sheet: `design-pass-site-2026-12-04-pricing-prices.png` (from the .py beside
it), the top of the page at 1440, the live words in all three.
- A. Four steps in rows: today; every price the same weight.
- B. Where you start, then what can follow: the audit and the first AI
  employee as two large panels with the price at 40px; the operating system
  and the retainer below, smaller, under "What can follow, priced after the
  audit". Recommended: it answers the one price reaction on record without
  hiding the number.
- C. One line in time: five stops from the meeting to the retainer with their
  prices, the facts in four columns underneath, away from their prices.

Pick: B. Will: "B, start then follow". Built in pricing/page.js as drawn: "Where
you start" over the two panels (white, 16px corners, the price at 40px, 34px on
phones), "What can follow, priced after the audit" over the operating system
and the retainer in two columns, name and price on one line (stacked below
640px, where "AI operating system" pushed its price under it and "Retainer"
did not). Checked at 1440, 1024, 375 and 320: no overflow, no errors.

Details, three ways each (sheet `design-pass-site-2026-12-04-pricing-details.png`,
from the .py beside it):
1. "Free" said twice in the first panel ("Free AI audit", then "Free"):
   1 today, 2 "AI audit" then "Free" (recommended: said once, and the panel
   reads name then price like the second), 3 "The audit" then "Free".
2. Step numbers (Step 1 and Step 2 on the panels, none below, under a line
   that says "Four steps"): 1 today, 2 number all four, 3 no numbers
   (recommended: the two labels already say the order).
3. The two below split the width with a 56px gap and the panels with 24px, so
   the second column starts 15px off the second panel: 1 today, 2 on the
   panels' edges (recommended), 3 on the panels' text, indented 32px.

Details picked: Will, "2, 3, 2". The first panel is "AI audit" then "Free";
no step numbers; the two below split the width on the panels' edges (24px
gap). Checked at 1440 and 375, no overflow, no errors. Rule written into
design-taste `registers/marketing-site.md` ("A pricing page leads with what an
owner starts with").

### [x] /pricing whole page (4 Dec 2026)

The page at 1440 top to bottom: the prices (B, detailed), the seven money
questions, the close. One thing found: seven questions leave the two runs
uneven (four and three), where /pilot's were set to end level (21 Nov). Raised
with Will; nothing changed.

### [~] /about: brief and three skeletons (4 Dec 2026)

Brief: opened after an email, a LinkedIn message or a referral, to check the
person and the work are real before booking; reached from the header and the
home page's Who Builds It. Today: the introduction, Why One Builder in three
paragraphs, Recent Work as two text rows, the close; no photo (none supplied;
the charter allows one founder photo, here), nothing that shows the work
running, though the product demo is the strongest proof there is. Third person
(Will, 30 Oct 2026); clients never named.

Sheet: `design-pass-site-2026-12-04-about-skeleton.png` (from the .py beside
it), each whole page at 1440 drawn at 43%, the live words rearranged.
- A. Today: four sections of text.
- B. The person, then the proof: the introduction with the photo beside it and
  the three reasons as three short facts under it, then Recent Work led by the
  product demo playing, the barbershop beside it; two sections and the close.
  Recommended: the reader came to check the person and the work, and a face
  and the system running prove both where paragraphs cannot.
- C. The work first: the demo large on the first screen, who builds it with the
  photo below, the facts, the barbershop, the close; the home page already
  opens on the same video.
Both B and C need Will's photo; until it arrives the introduction runs full
width.

### [x] /pricing, the words (4 Dec 2026)

Will: "we're not done on the pricing page. There's still the actual text on
it." Every line read cold against the charter's wording rules and the Lines
register. Sheet: `design-pass-site-2026-12-04-pricing-words.png` (from the .py
beside it), nine numbered changes, today against proposed, and what stays with
its reason. In short: the line under the heading loses "Four steps, taken in
order" (the layout says it, and "taken in order" no longer matches "What can
follow"); two long rows split; the AI employee said in plain words the first
time ("Software built for one office job"); the day 30 terms said as "Nothing is
charged unless you choose" (true: no answer means paused, engagement-process.md);
the credit row moved last; "What can follow" without "priced after the audit";
the retainer's "limit on AI usage" said as "AI running costs up to a set limit"
(the usage cap); the report row in the rows' grammar; an eighth question, "What
happens if Herbert AI stops?", so the runs end level. Kept: the heading ("fixed"
reads as a fixed price on a pricing page; the clearer, longer version was
weighed), the operating system's rows, the questions' heading, the close.

Pick: Will, "All". The nine changes built in pricing/page.js and the eighth
question added to questions.js's PRICING list (which also settles the whole
page's one open point, the uneven runs). Checked at 1440 and 375: the two panels
now four rows each and close to level, the questions four and four, no overflow,
no errors. /pricing is done for this pass: prices, details, words, whole page.

### [x] Less copy: /pricing cut to its name, /pilot's terms gone (4 Dec 2026)

Will, reading the built /pricing: "The order is free, the rest is fixed. I
think there's just too much words going on. There's just way too much going on.
My attention I just have no interest in even reading this ... just have the
heading as pricing. We don't need to have this copy everywhere", and on /pilot:
"can we remove the no obligation on how your business runs your written report
thing as well? And what is your written report as well? Or 2 days ... our word
copy is just doing too much".

Built: /pricing's first section is "Pricing" alone (no label, no line under
it), then the two panels and the two below with one line each: "A meeting on
how your business runs, then a written report on what your admin costs you." /
"Software built for one office job, working in 14 days or it is free. $200 a
month after the first 30 days." / "One system your whole team works out of,
priced after the audit." / "Hosting, fixes and a set number of small changes,
with no minimum term." The terms the rows carried (the first 30 days, the
$3,500 credit, the saving test, the usage cap, the monthly report) are in the
questions and the agreement. /pilot's hero has no terms under the heading.
Checked at 1440 and 375, no overflow, no errors. The words sheet approved an
hour earlier is superseded. Rule: CHARTER.md ("Say the least a page can"),
design-taste `registers/marketing-site.md` ("A page says the least it can") and
the writing-style Lines register (calibration entry, 4 Dec 2026).

### [~] /pricing laid out again: the first screen, and cards that open (4 Dec 2026)

Will: "can we have the where you start, have it display as one, like the
section takes up an entire page, and then the what can follow things are like
little cards that you can follow, that you can hover over, and then they
expand." Built: the first section ("Pricing", Where you start, the two prices)
fills the screen under the header from laptop width, content centred, the
panels larger (title 36px, price 60px, line 18px at 1440); What can follow is a
section of its own with the operating system and the retainer as two small
white cards (name, price, a plus), each opening to its one line on hover, or
on a tap or Enter, which keeps it open (`components/site/FollowCard.js`; the
line is in the page either way; no height animation under reduced motion).
Checked with Playwright: at 1440x900 the first section runs 76 to 900; hovering
the first card opens it (83 to 140px) and not the other; at 375 a tap opens it;
no overflow, no errors. Waiting on Will's look.

### [~] /pricing: what other pricing pages do (scout, 4 Dec 2026)

Will, on the built page: "let's have more information ... It just looks very
plain right now. I'm struggling with what to do with this page. Can you look at
what other software pricing pages do? I don't know what to do." Eight pricing
pages captured with Playwright at 1440: Linear, Stripe, Basecamp, Designjoy, Fin
(Intercom's AI agent), Lindy (AI employees), Attio, Superside. Sheet:
`design-pass-site-2026-12-04-pricing-scout.png` (on disk, not committed: the
captures are third-party pages).

What they do that /pricing does not: 1 ticks for what is included, short lines
read at a glance (Basecamp, Linear, Lindy, Attio); 2 three promises, a bold line
and a sentence each (Fin, Lindy, Basecamp); 3 a cost calculator in the
visitor's own numbers (Fin); 4 what the money buys, shown as the product doing
it (Lindy); 5 how it works in three pictures (Designjoy). Recommended: 1, 2 and
3 (the prices with four or five ticks each; "Live in 14 days or it's free",
"Told if it won't pay for itself", "No lock-in"; a "What your admin costs you"
calculator, hours and an hourly cost in, a yearly figure out); 4 and 5 skipped,
since the home page shows the product working and How It Works the steps.
Waiting on Will's pick.

Pick: Will, "Ticks, promises, calculator". Built on /pricing: each price lists
what it includes as ticks (`components/site/Ticks.js`; ink ticks, short noun
phrases, every one a published term); under the prices a band of three
promises ("Live in 14 days, or it's free", "Told if it won't pay for itself",
"No lock-in"), a bold line and a sentence each; a Calculator section, "What
your admin costs you.", with two sliders (hours a week on repeat jobs, what an
hour costs) and a yearly figure set beside the $3,500 as weeks of that same
time, nothing else claimed (`components/site/AdminCostCalculator.js`); the What
can follow cards open to ticks. Checked with Playwright at 1440x900 (the first
section 76 to 900 with the panels inside it; the sliders move by keyboard and
the sums are right: 10 h x $45 x 48 = $21,600 and 8 weeks, 20 h x $60 = $57,600
and 3 weeks) and at 375; no overflow, no errors.

### [x] Tab names: the page's name, then Herbert AI (4 Dec 2026)

Will: "the tab name says pricing. It should just be pricing. Don't show the
free AI audit thing. Same as the about page, and the how it works, and have the
home page just say home page dash Herbert AI, or not dash, like the line." The
layout's template is now "%s | Herbert AI" and the default "Home | Herbert AI";
/pricing, /about, /pilot ("How It Works"), /faq and /pilot/sample-audit ("Sample
Audit") carry their names only. Checked: Home, How It Works, Pricing, About,
FAQ and Product Demo all read "<name> | Herbert AI". Left as they were: the
share-card titles (openGraph) and the descriptions, which still say what the
business does for search engines and link previews.

Then, after the AI search check (Will asked whether the site is good for AI
visibility; the short titles had dropped the words people search, which the
AEO plan's M1 put there on 20 Oct): Will, "Yes, put it back". Home is
"Herbert AI | Custom software and AI for small businesses" and /pilot "Free AI
Audit | Herbert AI"; Pricing, About and FAQ stay short. Checked on the local
server's HTML titles.

### [x] /adelaide kept (4 Dec 2026)

Will asked how to rank first for "AI Adelaide" searches; one page about Herbert
AI in Adelaide was built on `preview/adelaide-page`, off the header and linked
from the footer's "Adelaide" (docs/aeo/PLAN.md, M4). Will, on the preview:
"Keep it". Fast-forwarded into `preview/pass-pricing-about`, so one branch now
holds the pricing pass and the Adelaide page.

### [x] /pricing: the names as titles, a line on each card (4 Dec 2026)

Will: "I like the pricing page now. ... with the what can follow thing ... can
you make operating system capitalized? And also, should we fill them out a bit
more, or what do you think? Or just leave them?" Built: the four names are
titles (AI Audit, Your First AI Employee, AI Operating System, Retainer), all
four so they match. The cards stay small but each says in one plain line what
it is before it is opened ("One system your whole team works out of, with your
AI employees inside it", "Looks after your system once it is live"), since the
name alone means nothing to a stranger (charter rule 8) and a phone has no
hover; no more ticks than before. The $3,500 credit is said once, on the
operating system card ("The $3,500 comes off it if you go ahead within 60
days"), and left the AI employee panel, which is five ticks like the audit's.
Checked with Playwright at 1440 (closed and open) and 375; no overflow, no
errors.

### [~] /about, redrawn lean: three options (4 Dec 2026)

Will: "Yep, merge them. Let's do the about page now." (preview/pass-pricing-about
merged to main the same day, 326136e, live and checked.) The first About sheet
(2026-12-04-about-skeleton) still carried the live paragraphs and was not
picked; redrawn with what /pricing taught (few words, the page made of short
facts and the product). Sheet: `design-pass-site-2026-12-04-about-lean.png`
(from the .py beside it), each whole page at 1440 drawn at 43%.
- A. The person, then the proof: the heading and one line ("Herbert AI is built
  in Adelaide by Will Herbert, who builds every system himself, from the first
  audit to the day it goes live.") with the photo beside them; the three
  reasons as a band of short facts in /pricing's promises idiom; Recent Work led
  by the product demo, the barbershop as a card beside it. Recommended.
- B. The proof first: the demo large on the first screen; the photo with the
  three facts below.
- C. A founder card: photo, name, "Founder, Herbert AI · Adelaide", five ticks
  and the email in one card; then Recent Work.
All three need Will's photo (FOUNDER_PHOTO in about/page.js); without it the
introduction runs full width.

### [~] /about: about Will, and everything he has built (scout, 4 Dec 2026)

Will: "Do we have the about page about me or about the business? ... can you
look at other about pages? ... I like A though. But I think if it's about me,
it needs to be a showcase of everything I've built. So it looks a lot more
complete." Herbert AI is one person, so About is about Will. Eight about pages
captured with Playwright (Pieter Levels, Marc Lou, Danny Postma, Rauno
Freiberg, Brian Lovin, Lee Robinson, Paco Coursey, Basecamp); sheet
`design-pass-site-2026-12-04-about-scout.png` (on disk, not committed: the
captures are third-party pages). The one that does what Will described is Marc
Lou's: photo, name, one line, three numbers, then a card for every product.

The inventory of what Will has built, from his files and Mind, each with a
status and whether a picture exists: the finance brokerage operations hub
(live, client), Herbert Reach and Herbert Audit (in development), the cold
email engine (running), the AI receptionist demos, the property manager and
accounting practice demos, the barbershop booking platform (ran live, ended),
Clutch (shipped, retired) and Orbit (retired). Recommended: A, with Recent Work
as "What Will has built", a card per build (screenshot, name, one line,
status), the finance hub first and large with the demo; the seven work builds,
Clutch and Orbit under "Also built", personal projects off; the missing
screenshots captured by Claude. Waiting on Will's word.

### [~] /about: three options from the three references (4 Dec 2026)

Will: "I like Peter Levels one as well. Under Lee Robinson.", then "show me
the different options though." Sheet: `design-pass-site-2026-12-04-about-builder.png`
(from the .py beside it; screenshots of Will's own builds in
`assets-2026-12-04/`), each whole page at 1440 drawn at 43%.
- A. Levels: a big round photo beside a short note from Will ("Hi, I'm Will.
  I build software and AI for small businesses, from Adelaide ...") naming
  what he has built, then a card for every build, Marc Lou's idea; speaks as
  "I". Recommended.
- B. Lee Robinson: "Will Herbert" as the heading, two short paragraphs, every
  build as one line in a list, a tall photo beside; no cards; speaks as "I".
- C. The site's voice: today's third-person heading with the photo beside,
  then the cards.
A and B break the site's third-person rule of 30 Oct 2026 on this one page,
as the references do; C keeps it.

### [~] /about, option A reviewed: the page with its pictures (4 Dec 2026)

Will picked A and asked for a review: "can we do like little mock-up demo
images ... so they look a bit cleaner", "talk about it like I've built these
things, but there's other things I've built as well", "there's also the things
that are similar to each other", "if I was someone looking at my page, then
that's all they've built", "go through all my uni courses ... my resume".

Gone through: the resume (C:/Files/Will/cv) and the 2026 university folders
(earlier years' coursework is not on this machine; the resume carries it).
Found beyond the earlier list: Mind (a memory graph, about 15,000 notes, in
daily use), the Go2Kin motion capture visualiser (IT Project 1, team of five),
the ASX announcement prediction model (Applied ML), and UniSA systems in C++,
.NET and Python. A photo is on file (C:/Files/Will/linkedin-pic.jpg).

Reviewed list: the finance operations hub large with the demo; eight cards:
Herbert Reach, AI receptionist (voice and message as one), Systems for five
industries (the property and accounting demos as one), the barbershop booking
platform, Herbert Audit, Mind, Clutch, the motion capture visualiser; and one
"And more" line (the ASX model, the codebase visualiser, a lead and outreach
engine, university work in C++, .NET and Python). The cold email engine is in
that line, not a card. Every card's picture is a white window on a grey
ground: four from the site's own drawings and the demo (hub, Reach, an industry
system, the sample audit report), five drawn to match and labelled as examples
(receptionist, booking, Mind, Clutch, motion capture). Words as Will: "Hi, I'm
Will. I build software and AI for small businesses from Adelaide, and I build
every system myself, so you deal with me from the first meeting to the day it
goes live. Below is some of what I've built: for clients, for my own business,
and at university." Label "Some of What I've Built". Sheet:
`design-pass-site-2026-12-04-about-a.png` (from the .py beside it), the page at
its real 1440. Waiting on Will's look; not built.

### [~] /about built on the preview branch (4 Dec 2026)

Will, on the drawn page: "Make my current LinkedIn photo the photo." The photo
on file (20 May 2026) was not his current one, so the current one was taken
from his own profile through his signed-in Chrome (800x800) and saved as
`public/will.jpg`. Built on `preview/pass-about` as drawn: the round photo and
the note as Will, the finance hub large with the demo playing in place, eight
cards each with its picture (`components/site/AboutMocks.js`; the three site
drawings as images in `public/about/`), the "And more" line, the close. The
frames are 4:3 on phones so the drawn screens fit. CHARTER.md's rule 5 now
names /about as the one page that speaks as Will. Checked with Playwright at
1440, 900 and 375: all four images load, nine builds, no overflow, no errors.
Waiting on Will's look at the preview; not merged.

### [~] /about cards: names, no pills (4 Dec 2026)

Will, on the live page: "we don't need to say if it's a demo or in development.
Remove the pills"; the Herbert Audit line ("The free AI audit as software")
leaned on the rest of the site ("Treat this page like there's no other
information"); and the titles should be names, not descriptions ("booking
platform for a barbershop, something else like barbershop booking platform").
Pills gone. Titles now: Brokerage Operations Hub, Herbert Reach, AI
Receptionist, Industry Hubs, Barbershop Booking Platform, Herbert Audit, Mind,
Clutch, Motion Capture Visualiser. The Herbert Audit line says what it does: an
owner gives their website and answers a few questions about last week, and it
shows the three jobs costing them the most, in hours and dollars. The title
rule went into the writing-style Interface register. Checked with Playwright at
1440, 900 and 375: images load, no overflow, no errors. On
`preview/about-titles`; not merged.

### [~] /pricing follow cards open gradually (4 Dec 2026)

Will: "instead of them just opening instantly, like have them gradually open an
animation for it". The open was 300ms ease-out, most of it in the first 60ms,
and on Will's PC it was instant: Windows Animation effects is off there, so
Chrome reports prefers-reduced-motion and the charter shows the finished state.
Now the card grows over 500ms on an ease-in-out curve and the ticks fade up in
turn from 140ms (60ms apart), done by about 0.55s; closing takes about 0.3s,
ticks first. Reduced motion still opens at once. Measured with Playwright on
hover, close, a phone tap and reduced motion. On
`preview/pricing-follow-motion`; not merged.
