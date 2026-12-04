import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs } from '@/app/components/site/schema'
import { Label, H1, H2, Section } from '../components/site/kit'
import Questions from '../components/site/pilot-questions'
import { questions as pick, PRICING } from '../components/site/questions'
import AuditClose from '../components/site/audit-close'
import FollowCard from '../components/site/FollowCard'
import Ticks from '../components/site/Ticks'
import AdminCostCalculator from '../components/site/AdminCostCalculator'

export const metadata = {
  title: 'Pricing',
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

// /pricing, Will's own pass of 4 Dec 2026 (the steps and every pick are in
// docs/design/design-pass-site-2026-09.md):
// - "B, start then follow": the audit and the first AI employee, the two steps
//   an owner says yes to first, large on the first screen under "Where you
//   start"; the operating system and the retainer smaller, under "What can
//   follow". The $25,000 floor put a clinic owner off on the 29 Oct call and the
//   $3,500 did not, so the big number stays but reads as a later step.
// - Cut ("there's just too much words going on", "just have the heading as
//   pricing"): the heading is the page's name, nothing under it.
// - The first screen is Where you start alone, and What can follow are cards
//   that open on hover or a tap (components/site/FollowCard.js).
// - From the pricing scout of eight software pricing pages ("Ticks, promises,
//   calculator"): what each price includes as ticks (components/site/Ticks.js),
//   three promises under the prices, and a calculator of what the repeat jobs
//   cost a year in the owner's own numbers (components/site/AdminCostCalculator.js).
// The four names are titles (Will, 4 Dec 2026: "can you make operating system
// capitalized"), and each card below says in one plain line what it is before it
// is opened, since "AI Operating System" means nothing to a stranger until it
// does (CHARTER.md, "The wording", rule 8) and a phone has no hover.
// Every tick and promise is a published term: 14 days or free from the kickoff
// call, the first 30 days included, then $200 a month or the move onto the
// owner's own accounts, the $3,500 off a bigger build within 60 days, the saving
// test, the licence that never ends (business/sales/engagement-process.md, the
// services agreement).
//
// Order matters: the accessible number first, the build floor after it. Decided
// 16 Sep 2026 on the pricing research (identity-2026-09-16 in the files repo).
const steps = [
  {
    title: 'AI Audit',
    price: 'Free',
    ticks: [
      'A meeting on how your business runs',
      'A written report in two business days',
      'What each repeat job costs you a year',
      'Which job to hand over first',
      'Yours to keep, whatever you decide',
    ],
  },
  {
    title: 'Your First AI Employee',
    price: '$3,500, fixed',
    ticks: [
      'Built for one job in your office',
      'Working on your actual clients in 14 days',
      'Your team okays every message it sends',
      'The first 30 days of hosting and support included',
      'Then $200 a month, or moved onto your own accounts',
    ],
  },
  {
    title: 'AI Operating System',
    price: 'From $25,000',
    line: 'One system your whole team works out of, with your AI employees inside it',
    ticks: [
      'Priced after the audit, as one fixed number',
      'A written list of what is included, and a delivery date',
      'The $3,500 comes off it if you go ahead within 60 days',
    ],
  },
  {
    title: 'Retainer',
    price: 'From $1,000 a month',
    line: 'Looks after your system once it is live',
    ticks: [
      'Hosting, and fixes when something breaks',
      'A set number of small changes each month',
      'A short report every month',
      'Month to month, no minimum term',
    ],
  },
]

const PROMISES = [
  ['Live in 14 days, or it’s free', 'Your first AI employee is working on your actual clients 14 days after the kickoff call, or you don’t pay for it.'],
  ['Told if it won’t pay for itself', 'If the audit shows the saving wouldn’t comfortably cover the price, you’re told so.'],
  ['No lock-in', 'Your data is yours, the licence to the code never ends, and nothing switches off without being handed over to you.'],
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
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-14 md:pt-20 pb-16 lg:py-14 lg:min-h-[calc(100svh-76px)] lg:flex lg:flex-col lg:justify-center">
          <H1>Pricing</H1>
          <p className="mt-10 lg:mt-12 mb-4 text-[16px] font-medium text-[#555]">Where you start</p>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.slice(0, 2).map((s) => (
              <div key={s.title} className="min-w-0 bg-white border border-[#111]/10 rounded-2xl p-6 sm:p-8 lg:p-10">
                <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-semibold tracking-[-0.025em] leading-[1.1] text-balance">{s.title}</h2>
                <p className="mt-2 text-[38px] md:text-[46px] lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.05]">{s.price}</p>
                <Ticks items={s.ticks} className="mt-6 pt-6 border-t border-[#111]/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The three promises: a bold line and a sentence each. */}
      <section className="bg-[#FAFAF8] text-[#111] border-t border-[#111]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16 md:py-20 grid md:grid-cols-3 gap-x-10 gap-y-8">
          {PROMISES.map(([t, d]) => (
            <div key={t} className="min-w-0 border-t-2 border-[#111] pt-4">
              <h2 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] leading-[1.2] text-balance">{t}</h2>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#555] text-pretty">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <Section>
        <Label>Calculator</Label>
        <H2>What your admin costs you.</H2>
        <AdminCostCalculator />
      </Section>

      {/* What can follow: small cards that open on hover, or on a tap on a phone
          (Will, 4 Dec 2026). items-start, so opening one does not stretch the
          other. */}
      <section className="bg-[#FAFAF8] text-[#111] border-t border-[#111]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16 md:py-20">
          <p className="mb-4 text-[16px] font-medium text-[#555]">What can follow</p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-[760px] items-start">
            {steps.slice(2).map((s) => (
              <FollowCard key={s.title} title={s.title} price={s.price} line={s.line} ticks={s.ticks} />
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
