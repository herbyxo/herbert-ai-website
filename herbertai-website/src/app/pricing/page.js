import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs } from '@/app/components/site/schema'
import { Label, H1, H2, Section } from '../components/site/kit'
import Questions from '../components/site/pilot-questions'
import { questions as pick, PRICING } from '../components/site/questions'
import AuditClose from '../components/site/audit-close'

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

      <Section first>
        <H1>Pricing</H1>

        <p className="mt-14 mb-4 text-[16px] font-medium text-[#555]">Where you start</p>
        <div className="grid md:grid-cols-2 gap-6">
          {steps.slice(0, 2).map((s) => (
            <div key={s.title} className="min-w-0 bg-white border border-[#111]/10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.1] text-balance">{s.title}</h2>
              <p className="mt-2.5 text-[34px] md:text-[40px] font-semibold tracking-[-0.03em] leading-[1.1]">{s.price}</p>
              <p className="mt-6 pt-5 border-t border-[#111]/10 text-[17px] leading-[1.55] text-[#555] text-pretty">{s.line}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 mb-4 text-[16px] font-medium text-[#555]">What can follow</p>
        <div className="grid lg:grid-cols-2 gap-x-6 gap-y-10 border-t border-[#111]/12 pt-6">
          {steps.slice(2).map((s) => (
            <div key={s.title} className="min-w-0">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-x-4 gap-y-1 mb-3.5">
                <h2 className="text-[22px] font-semibold tracking-[-0.02em] leading-[1.15]">{s.title}</h2>
                <p className="text-[18px] font-semibold tracking-[-0.01em]">{s.price}</p>
              </div>
              <p className="text-[16px] leading-[1.55] text-[#555] text-pretty">{s.line}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Label>Questions</Label>
        <H2>What you pay, and when.</H2>
        <Questions items={questions} />
      </Section>

      <AuditClose source="/pricing (end)" />
    </>
  )
}
