import { AUDIT_HREF } from './site/shared'
import DemoVideo from './site/DemoVideo'

// Homepage hero, rebuilt 6 Oct 2026 for the "Runs itself" concept
// (docs/design/CHARTER.md): the locked manifesto beside the product itself, an
// example office's board with its jobs finishing. Picks from the design pass
// (docs/design/design-pass-site-2026-09.md): option A the product window, board
// size 1 wider, the demo link under the board, alignment 3 both edges, and
// button option 2, the arrow with corners matching the board's window (7 Oct 2026),
// and spacing option 3, exactly one screen (10 Oct 2026).
//
// Spacing, from xl up: the hero fills the screen under the header (76px, fixed
// in Header.js; change both together) and centres its content, so
// the next section starts at the fold. 32px is the least padding above and
// below, for short screens where the content is taller than the space. Below xl
// the stacked hero is taller than a screen anyway, so it keeps fixed padding.
//
// Alignment, from xl (1280) up: a two-row grid. Row one holds the text and the
// board, so they share a top and a bottom: the headline is pulled up 0.118em so
// its capitals (not its line box) start on the board's top edge, measured from
// pixels, and the audit button is pushed to the bottom of the row so it ends on
// the board's bottom edge. Row two holds the note and the demo link on one
// baseline.
// Because the edges come from the grid, they hold whatever height the board is.
// Below xl the same items stack in reading order: headline, sub-line, button,
// note, board, link.
//
// The demo in place of the board (3 Dec 2026, on preview/demo-video). Will: "the
// first thing where it says today 5 example businesses ... we have the demo
// there". The board (components/runs/HeroBoard.js) gives its place to the two
// minute demo of a system built for a finance business, played in the same
// product window, and the line under it says what the video is in place of the
// link to the accounting demo. The row no longer stretches its right-hand item
// to the text's height: the player keeps its own shape, 16 by 10.
//
// The May 2026 hero (green-flood wipe, Bricolage display) is in git history.

export default function Hero() {
  return (
    <section className="bg-[#FAFAF8] text-[#111] xl:flex xl:flex-col xl:justify-center xl:min-h-[calc(100svh-76px)]">
      <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-12 pt-12 md:pt-20 xl:pt-8 pb-20 md:pb-28 xl:pb-8 grid xl:grid-cols-[0.72fr_1.28fr] xl:gap-x-12">
        <div className="order-1 flex flex-col xl:col-start-1 xl:row-start-1">
          <h1
            className="font-bold tracking-[-0.045em] leading-[0.95] xl:-mt-[0.118em]"
            style={{ fontSize: 'clamp(48px, 5vw, 72px)' }}
          >
            Less admin.
            <br />
            More money.
            <br />
            Built to run itself.
          </h1>
          <p className="mt-7 mb-8 text-[19px] leading-[1.45] max-w-[38ch] text-[#333] text-balance">
            Custom software and AI for small businesses, built in Adelaide.
          </p>
          <a
            href={AUDIT_HREF}
            className="mt-auto self-start inline-flex items-center gap-2 bg-[#111] text-white rounded-[10px] px-6 py-3.5 text-[16px] font-medium hover:bg-[#2a2a2a] transition-colors"
          >
            Book a free AI audit <span aria-hidden>&rarr;</span>
          </a>
        </div>
        <span className="order-2 mt-3 xl:mt-3.5 xl:self-baseline text-[16px] text-[#555] xl:col-start-1 xl:row-start-2">
          45 minutes on where your office hours go, and a written report back
        </span>
        <div className="order-3 mt-12 xl:mt-0 xl:col-start-2 xl:row-start-1 xl:self-end">
          <DemoVideo bare />
        </div>
        <span className="order-4 mt-3.5 xl:self-baseline xl:text-right text-[16px] text-[#555] xl:col-start-2 xl:row-start-2">
          A system built for a finance business
        </span>
      </div>
    </section>
  )
}
