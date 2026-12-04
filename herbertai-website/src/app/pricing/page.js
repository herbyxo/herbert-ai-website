import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs } from '@/app/components/site/schema'
import { Label, H1, H2, Section } from '../components/site/kit'
import Questions from '../components/site/pilot-questions'
import { questions as pick, PRICING } from '../components/site/questions'
import AuditClose from '../components/site/audit-close'
import FollowCard from '../components/site/FollowCard'

export const metadata = {
  title: 'Pricing | Free AI audit, a $3,500 first AI employee, builds from $25,000',
  description:
    'Four steps, each priced before you take it. A free AI audit, your first AI employee at $3,500 and live in 14 days or free, an AI operating system from $25,000 priced after the audit, retainers from $1,000 a month.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing · Herbert AI',
    description: 'The audit is free. Your first AI employee is $3,500. Builds from $25,000. Retainers from $1,000 a month.',
    url: '/pricing',
    images: [OG_IMAGE],
  },
}

// /pricing on the charter (hands-off pass, 22 Nov 2026), and in Will's own pass
// (4 Dec 2026, "B, start then follow"): the two steps an owner says yes to first,
// the audit and the first AI employee, as two large panels under "Where you
// start", and the operating system and the retainer below them, smaller, under
// "What can follow, priced after the audit". The $25,000 floor put a clinic owner
// off on the 29 Oct call and the $3,500 did not, so the big number stays on the
// page but reads as a later step, not the ask. The steps start on the first
// screen: the price is what the reader came for. Details (Will, "2, 3, 2"): the
// first panel is "AI audit" then "Free", so free is said once; no step numbers,
// since the two labels say the order; the two below split the width on the
// panels' edges, the same 24px gap. The words had their own pass the same day
// (Will: "All", sheet docs/design/design-pass-site-2026-12-04-pricing-words.png):
// read cold, a coined term said plainly the first time ("Software built for one
// office job"), one row one thing, the day 30 terms as "Nothing is charged unless
// you choose" (no answer by day 30 means paused, business/sales/
// engagement-process.md), and the retainer's usage cap as "AI running costs up to
// a set limit".
//
// Then cut (Will, 4 Dec 2026, on the built page: "there's just too much words
// going on", "just have the heading as pricing. We don't need to have this copy
// everywhere"): the heading is the page's name, with no label over it and no line
// under it, and each price has one line. The terms the rows carried (the first 30
// days, the $3,500 credit, the saving test, the usage cap, the monthly report)
// are in the questions and the agreement.
//
// Then laid out again (Will, 4 Dec 2026: "can we have the where you start ...
// the section takes up an entire page, and then the what can follow things are
// like little cards ... that you can hover over, and then they expand"): Where
// you start fills the first screen with the two prices at size, and the
// operating system and the retainer are small cards in a section of their own,
// each opening to its one line (components/site/FollowCard.js).
//
// Order matters: the accessible number first, the build floor after it, and
// the sentence that tells a visitor the big number is not the ask. Decided
// 16 Sep 2026 on the pricing research (identity-2026-09-16 in the files repo).
const steps = [
  { title: 'AI audit', price: 'Free', line: 'A meeting on how your business runs, then a written report on what your admin costs you.' },
  { title: 'Your first AI employee', price: '$3,500, fixed', line: 'Software built for one office job, working in 14 days or it is free. $200 a month after the first 30 days.' },
  { title: 'AI operating system', price: 'From $25,000', line: 'One system your whole team works out of, priced after the audit.' },
  { title: 'Retainer', price: 'From $1,000 a month', line: 'Hosting, fixes and a set number of small changes, with no minimum term.' },
]

// The money questions, from the one list every page shares (questions.js).
const questions = pick(PRICING)

export default function Pricing() {
  return (
    <>
      <JsonLd data={breadcrumbs([['Pricing', '/pricing']])} />

      {/* Where you start fills the first screen from laptop width, its content
          centred under the 76px header, the way the home page's hero does. */}
      <section className="bg-[#FAFAF8] text-[#111]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-14 md:pt-20 pb-20 lg:py-16 lg:min-h-[calc(100svh-76px)] lg:flex lg:flex-col lg:justify-center">
          <H1>Pricing</H1>
          <p className="mt-12 lg:mt-14 mb-4 text-[16px] font-medium text-[#555]">Where you start</p>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.slice(0, 2).map((s) => (
              <div key={s.title} className="min-w-0 bg-white border border-[#111]/10 rounded-2xl p-6 sm:p-8 lg:p-10">
                <h2 className="text-[26px] md:text-[32px] lg:text-[36px] font-semibold tracking-[-0.025em] leading-[1.1] text-balance">{s.title}</h2>
                <p className="mt-2.5 text-[38px] md:text-[48px] lg:text-[60px] font-semibold tracking-[-0.035em] leading-[1.05]">{s.price}</p>
                <p className="mt-7 pt-6 border-t border-[#111]/10 text-[17px] lg:text-[18px] leading-[1.55] text-[#555] text-pretty">{s.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What can follow: small cards that open on hover, or on a tap on a phone
          (Will, 4 Dec 2026). items-start, so opening one does not stretch the
          other. */}
      <section className="bg-[#FAFAF8] text-[#111] border-t border-[#111]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16 md:py-20">
          <p className="mb-4 text-[16px] font-medium text-[#555]">What can follow</p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-[760px] items-start">
            {steps.slice(2).map((s) => (
              <FollowCard key={s.title} title={s.title} price={s.price} line={s.line} />
            ))}
          </div>
        </div>
      </section>

      <Section>
        <Label>Questions</Label>
        <H2>What you pay, and when.</H2>
        <Questions items={questions} />
      </Section>

      <AuditClose source="/pricing (end)" />
    </>
  )
}
