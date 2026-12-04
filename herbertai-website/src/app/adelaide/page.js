import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs, service } from '@/app/components/site/schema'
import { Label, H1, Section } from '../components/site/kit'
import DemoVideo from '../components/site/DemoVideo'
import AuditClose from '../components/site/audit-close'

// /adelaide, the one page about Herbert AI in Adelaide (4 Dec 2026). Will asked
// how to rank first for searches like "AI Adelaide" and "AI development
// Adelaide": Search Console showed the site only for brand searches, and the
// Adelaide searches it did appear for ("business automation adelaide" at 15)
// came through /automation-adelaide, cut on 16 Sep, so no page was about
// Adelaide any more. Will: "build it with the footer link and then show me what
// it looks like, and I'll decide." So it is off the header, linked from the
// footer's "Adelaide", and built from the site's own parts so it looks like the
// rest. One page, not a page per city or per service: that is what Google calls
// scaled content (docs/aeo/PLAN.md, "What the research says not to do").
//
// The words are the site's own facts said for Adelaide: what gets built is the
// FAQ's ("What does Herbert AI do?", "What if what I need is not on the site?"),
// who it is for is "Who is it for?". Will builds every system himself (FAQ,
// "Will Herbert builds all of it").

const TITLE = 'AI Development and Automation in Adelaide'
const DESCRIPTION =
  'Herbert AI builds AI employees and custom software for Adelaide small businesses: software that does one office job every day, and one system a whole office works out of. Built in Adelaide by Will Herbert, starting with a free AI audit.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/adelaide' },
  openGraph: {
    title: 'AI and custom software for Adelaide businesses · Herbert AI',
    description: DESCRIPTION,
    url: '/adelaide',
    images: [OG_IMAGE],
  },
}

const BUILT = [
  ['AI employees', 'Software that does one office job every day: chasing documents, answering enquiries, confirming bookings.'],
  ['AI operating systems', 'One system a whole office works out of, with the AI employees working inside it.'],
  ['Custom software', 'An intake form, an internal admin tool, or two systems that do not talk to each other.'],
]

export default function Adelaide() {
  return (
    <>
      <JsonLd
        data={[
          service({
            name: 'AI development and automation in Adelaide',
            description: DESCRIPTION,
            path: '/adelaide',
            serviceType: 'AI development',
            audience: 'Owner-operated businesses with 3 to 20 staff',
            area: 'Adelaide',
          }),
          breadcrumbs([['Adelaide', '/adelaide']]),
        ]}
      />

      <Section first>
        <Label>Adelaide</Label>
        <H1 wide>AI and custom software for Adelaide businesses.</H1>
        <p className="mt-7 max-w-[60ch] text-[18px] leading-[1.55] text-[#555] text-pretty">
          Built in Adelaide by Will Herbert, who builds every system himself. Adelaide businesses can meet him in person.
        </p>
        <div className="mt-12">
          <DemoVideo bare />
          <p className="mt-3 text-[15px] text-[#555]">A system built for a finance business</p>
        </div>
      </Section>

      <Section>
        <Label>What Gets Built</Label>
        <div className="mt-2 grid md:grid-cols-3 gap-x-10 gap-y-8">
          {BUILT.map(([t, d]) => (
            <div key={t} className="min-w-0 border-t border-[#111]/15 pt-4">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] leading-[1.2]">{t}</h2>
              <p className="mt-2 text-[16px] leading-[1.55] text-[#555] text-pretty">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-[60ch] text-[16px] leading-[1.55] text-[#555] text-pretty">
          For owner-run businesses with 3 to 20 staff: health clinics, property managers, trades with an office, venues,
          and accountants and bookkeepers.
        </p>
      </Section>

      <AuditClose source="/adelaide (end)" />
    </>
  )
}
