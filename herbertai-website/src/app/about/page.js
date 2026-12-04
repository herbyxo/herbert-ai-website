import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs, IDS, SITE_URL } from '@/app/components/site/schema'
import { Label, Section, linkClass } from '../components/site/kit'
import AuditClose from '../components/site/audit-close'
import DemoVideo from '../components/site/DemoVideo'
import { Shot, ReceptionMock, BookingMock, MindMock, ClutchMock, MocapMock } from '../components/site/AboutMocks'

export const metadata = {
  title: 'About',
  description:
    'Will Herbert builds custom software and AI for small businesses from Adelaide, and builds every system himself. Some of what he has built: an operations hub for a finance brokerage, Herbert Reach, AI receptionists and a booking platform.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Will Herbert · Herbert AI',
    description: 'Custom software and AI for small businesses, built in Adelaide by one person you deal with directly.',
    url: '/about',
    images: [OG_IMAGE],
  },
}

// /about, Will's own pass (4 Dec 2026). Herbert AI is one person, so the page is
// about him and shows what he has built. Will picked the layout from three
// about pages he liked: Pieter Levels' (a big round photo beside a short note
// that names what he built), with Marc Lou's idea of a card for every build
// ("I like A", "it needs to be a showcase of everything I've built. So it looks
// a lot more complete").
//
// The page speaks as Will ("I"), as those pages do. It is the one page that
// does: everywhere else the business speaks in the third person (Will, 30 Oct
// 2026; CHARTER.md, "The wording", rule 5).
//
// The builds were reviewed before they were drawn (Will: "there's also the
// things that are similar to each other", "if I was someone looking at my page,
// then that's all they've built"): his resume and university folders gone
// through, the property and accounting demos merged into one card, the voice and
// message receptionists into one, and the wording says this is some of what he
// has built ("Some of What I've Built", "And more"). Every card has a picture
// in one style (components/site/AboutMocks.js). Clients are never named: the
// work is described by its kind (CHARTER.md, "Nothing is claimed").
//
// The photo is Will's LinkedIn profile photo as it was on 4 Dec 2026 (Will:
// "Make my current LinkedIn photo the photo").
//
// Cards, 4 Dec 2026 (Will, after it went live): no status pills ("we don't need
// to say if it's a demo or in development"); each title is a name, not a
// description ("booking platform for a barbershop, something else like
// barbershop booking platform"); and each line reads cold, as if the reader had
// seen nothing else on the site ("Treat this page like there's no other
// information"). The title rule is in the writing-style Interface register.

const FEATURE = {
  name: 'Brokerage Operations Hub',
  line: 'Every client file on one board, documents chased, emails drafted for a person to approve, and financial documents read into a table.',
}

const BUILDS = [
  { name: 'Herbert Reach', line: 'A small business’s marketing department: writes ads, runs ads, answers leads, books jobs.', picture: <Shot src="/about/reach.webp" alt="The Herbert Reach dashboard for an example plumbing business" scale={200} /> },
  { name: 'AI Receptionist', line: 'Answers calls and messages, and books the appointment.', picture: <ReceptionMock /> },
  { name: 'Industry Hubs', line: 'The same kind of hub, made for health, property, trades, hospitality and finance offices.', picture: <Shot src="/about/os.webp" alt="An operations hub for an example property agency" scale={240} /> },
  { name: 'Barbershop Booking Platform', line: 'Bookings with deposits, reminders and a dashboard for the owner.', picture: <BookingMock /> },
  { name: 'Herbert Audit', line: 'An owner gives their website and answers a few questions about last week, and it shows the three jobs costing them the most, in hours and dollars.', picture: <Shot src="/about/audit.webp" alt="A sample report for a four person accounting practice" scale={125} /> },
  { name: 'Mind', line: 'A memory for AI assistants: every decision noted and loaded into the next session.', picture: <MindMock /> },
  { name: 'Clutch', line: 'An AI study app for university students, built and shipped in about three weeks.', picture: <ClutchMock /> },
  { name: 'Motion Capture Visualiser', line: 'Camera video, detected poses and a 3D scene together. A university project, with a team of five.', picture: <MocapMock /> },
]

function CardText({ name, line, big = false }) {
  return (
    <div className="px-[18px] pt-4 pb-[18px]">
      <h3 className={`font-semibold tracking-[-0.015em] leading-[1.2] ${big ? 'text-[20px] md:text-[22px]' : 'text-[18px]'}`}>{name}</h3>
      <p className="mt-1.5 text-[15px] leading-[1.45] text-[#555] text-pretty">{line}</p>
    </div>
  )
}

const CARD = 'min-w-0 flex flex-col overflow-hidden rounded-[14px] border border-[#111]/10 bg-white'

export default function About() {
  return (
    <>
      <JsonLd data={[{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${SITE_URL}/about`, mainEntity: { '@id': IDS.will } }, breadcrumbs([['About', '/about']])]} />

      <section className="bg-[#FAFAF8] text-[#111]">
        <div className="mx-auto grid max-w-[1076px] items-center gap-x-16 gap-y-8 px-6 pt-12 pb-16 md:grid-cols-[300px_1fr] md:pt-[72px] md:pb-[88px] lg:px-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/will.jpg" alt="Will Herbert" width={300} height={300} className="h-[200px] w-[200px] rounded-full object-cover md:h-[300px] md:w-[300px]" />
          <div className="min-w-0">
            <h1 className="font-bold tracking-[-0.04em] leading-none" style={{ fontSize: 'clamp(36px, 3.2vw, 44px)' }}>Hi, I’m Will.</h1>
            <p className="mt-6 max-w-[54ch] text-[18px] leading-[1.55] text-[#333] text-pretty md:text-[19px]">
              I build software and AI for small businesses from Adelaide, and I build every system myself, so you deal with me
              from the first meeting to the day it goes live.
            </p>
            <p className="mt-4 max-w-[54ch] text-[18px] leading-[1.55] text-[#333] text-pretty md:text-[19px]">
              Below is some of what I’ve built: for clients, for my own business, and at university.
            </p>
            <p className="mt-5">
              <a href="mailto:hello@herbert-aisolutions.com" className={`text-[16px] ${linkClass}`}>hello@herbert-aisolutions.com</a>
            </p>
          </div>
        </div>
      </section>

      <Section>
        <Label>Some of What I’ve Built</Label>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className={`${CARD} md:col-span-2 lg:row-span-2`}>
            <div className="flex flex-1 items-center border-b border-[#111]/[0.08] bg-[#F1F0EC] p-[18px]">
              <div className="w-full"><DemoVideo bare /></div>
            </div>
            <CardText name={FEATURE.name} line={FEATURE.line} big />
          </div>
          {BUILDS.map((b) => (
            <div key={b.name} className={CARD}>
              {b.picture}
              <CardText name={b.name} line={b.line} />
            </div>
          ))}
        </div>
        <p className="mt-7 max-w-[70ch] text-[17px] leading-[1.55] text-[#555] text-pretty">
          And more: a model that predicts how ASX announcements move a share price, a codebase visualiser, a lead and outreach
          engine, and university work in C++, .NET and Python.
        </p>
      </Section>

      <AuditClose source="/about (end)" />
    </>
  )
}
