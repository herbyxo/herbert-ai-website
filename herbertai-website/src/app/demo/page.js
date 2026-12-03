import { Label } from '../components/site/kit'
import { SITE_URL } from '../components/site/schema'
import AuditClose from '../components/site/audit-close'
import DemoVideo from '../components/site/DemoVideo'

// /demo, the product demo on a page of its own (3 Dec 2026): the link that goes
// in an email or a message, so the person who opens it lands on the video and
// plays it here. The home page carries the same player in its Product Demo
// section; this page is for someone sent straight to it.
//
// Like /demo/[industry] it is not a site page: not indexed, not in the sitemap
// and not in the header, so the site stays the six pages settled on 22 Nov 2026
// (docs/design/CHARTER.md, "Settled: the pages"). Unlike those it keeps the
// header and footer, since Header and Footer only hide under /demo/.
//
// The share image is a file in public/, named here and not an opengraph-image
// file in this folder, because a file here would also replace the card of every
// /demo/[industry] link already sent. LinkedIn and Facebook cache the image by
// URL: change the v= when the image changes.
//
// The heading is set at the section-heading size on one line, not the page
// heading's, so the whole player is on the first screen of a laptop. It says
// what the person sent here is looking at, in the words of the message that
// sent them ("a system I built for a finance business"); it replaced "A finance
// office's system, in two minutes." on Will's word (3 Dec 2026).
//
// The words on this page follow the Interface register (writing-style), not the
// site's sentence headings (Will, 4 Dec 2026: "apply the interface writing style
// to my product demo page"): it shows software, so the heading is a Title Case
// headline with no full stop, the tab is the page's name, and the player's parts
// are named the way the app names its screens.

const TITLE = 'Product Demo'
const DESCRIPTION =
  'A two minute walkthrough of an operating system built for a finance business: every file on one board, the chase emails written each morning, and financials read into a table.'
const SHARE = '/video/finance-os-demo-share.jpg?v=2026-12-03'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/demo' },
  robots: { index: false, follow: false },
  openGraph: {
    type: 'video.other',
    title: 'A System Built for a Finance Business · Herbert AI',
    description: DESCRIPTION,
    url: '/demo',
    images: [{ url: SHARE, width: 1200, height: 630, alt: 'The Pipeline Board, a board of client files, with a play button over it' }],
    // Written in full: Next resolves a share image against the site's address but leaves a video's as it is given.
    videos: [{ url: `${SITE_URL}/video/finance-os-demo.mp4`, type: 'video/mp4', width: 1600, height: 1000 }],
  },
}

export default function Page() {
  return (
    <>
      <section className="bg-[#FAFAF8] text-[#111]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-10 md:pt-12 pb-20 md:pb-24">
          <Label>Product Demo</Label>
          <h1 className="font-bold tracking-[-0.04em] leading-[1] text-balance" style={{ fontSize: 'clamp(36px, 3.6vw, 52px)' }}>
            A System Built for a Finance Business
          </h1>
          <div className="mt-8">
            <DemoVideo />
          </div>
        </div>
      </section>
      <AuditClose source="demo" />
    </>
  )
}
