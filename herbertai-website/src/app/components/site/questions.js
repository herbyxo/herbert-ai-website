// Every question the site answers, each asked once and answered once (Will,
// 4 Dec 2026: "yes, do the one file"). Before this, /pilot, /pricing and /faq
// each kept their own list, and six questions were asked on two pages with two
// different answers ("Why is the audit free?", "Do I have to buy anything after
// the audit?", "What does $3,500 get me?", "Will it talk to my clients on its
// own?", "Do I have to change my software?", "Is there any lock-in?"). Each was
// merged into one answer that keeps the facts of both.
//
// A page shows the questions for its job by naming them: /pilot the audit and
// the first AI employee, /pricing the money, /faq all of them. Edit an answer
// here and every page that shows it changes with it.
//
// The answers are plain facts (CHARTER.md, "The wording"), checked against the
// services agreement (business/sales/services-agreement-template.md): data with
// providers hosting in Australia and never used to train an AI model (9.2),
// every record the client's (7.1), a licence to the code that never ends (7.2),
// the operator's manual (8.1), nothing switched off or held back (8.2). Nothing
// here says a build cannot fail: the agreement does not warrant that.
//
// "build" was "Couldn't I just use ChatGPT?" until 4 Dec 2026, when Will asked
// for "can't I build this myself", geared to the expertise: owners "don't know
// where their team's hours actually go or what's worth building" (his line),
// then the build as the pilot run sheet does it
// (business/sales/pilot-build-runsheet.md: the test set from past cases, the
// shadow run, spend limits, the kill switch, the action log, monitoring).
//
// The FAQPage structured data is on /faq alone, which shows every question:
// Google asks for a question that appears on several pages to be marked up once.

export const Q = {
  what: ['What does Herbert AI do?', 'Herbert AI builds custom software and AI for small businesses, from Adelaide. Most work starts as an AI employee, software that does one office job every day, like chasing documents, answering enquiries or confirming bookings, with someone on your team okaying every message before it is sent. Bigger builds put the whole office on one system, with the AI employees working inside it. Will Herbert builds all of it.'],
  who: ['Who is it for?', 'Owner-run businesses with roughly 3 to 20 staff. Health clinics, property managers, trades with an office, venues, and accountants and bookkeepers come first, but the audit works for any office with admin that repeats every week.'],
  employee: ['What is an AI employee?', 'Software with one job in your business, chasing documents or answering the front desk for example. It works on your actual clients every day and takes over the repetitive part of a job, not the person doing it. Anything it sends to a customer is approved by someone on your team first.'],
  job: ['What counts as a job worth handing over?', 'An office job someone does over and over, the same steps every time: chasing documents, re-typing details, writing the same emails, confirming bookings.'],
  start: ['How do I get started?', 'With the free AI audit: a meeting on how your business runs, then a written report within two business days that puts a yearly cost on the three jobs taking the most hours and says which one to hand over first. Book it on the How It Works page.'],
  free: ['Why is the audit free?', 'Because it shows whether there is a job worth building on. You get a written report within two business days. If there is a job worth building, it comes with a price for your first AI employee, and if there is not, you are told so. The report is yours either way.'],
  buy: ['Do I have to buy anything after the audit?', 'No. The report ends with a price and the payback in your own figures, and the decision is yours. There is no follow-up sequence and no pressure call.'],
  long: ['How long does it take?', 'Your first AI employee is working 14 days after the kickoff call, or you do not pay. An AI operating system gets one fixed price and a delivery date in writing, agreed after the audit.'],
  late: ['What if it is not live in 14 days?', 'Then it is free. The 14 days start at the kickoff call, once access to the tools involved has been given.'],
  build: ['Couldn’t I just build this myself?', 'Yes, you could build a tool, and a first version takes a weekend. What is hard to see from inside the business is where your team’s hours actually go and which job is worth building, and the audit works that out. Then the build: tested against your own past cases, run beside your team with nothing sent until its drafts match theirs, and switched on only with spend limits, an off switch, a log of every action and monitoring in place. That is most of the work, none of it shows in a first version, and here it takes 14 days.'],
  technical: ['Do I need any technical knowledge?', 'None. Will handles the build, the hosting and the AI setup, and walks your team through it when it goes live. You explain how the business runs and what is slowing it down.'],
  other: ['What if what I need is not on the site?', 'Bring it to the audit. Most of the work is specific to one business: a custom intake form, an internal admin tool, or two systems that do not talk to each other. If it is worth building it gets a price, and if it is not you are told so.'],
  where: ['Where is Herbert AI based?', 'Adelaide, South Australia, working with businesses across Australia. You deal with Will directly from the audit to the day it goes live, with no account manager in between.'],
  cost: ['What does it cost?', 'The audit is free. Your first AI employee, built for one job, is $3,500 fixed and working in 14 days or it is free. An AI operating system, the one system a whole office works out of, starts from $25,000 and is priced after the audit. Retainers start from $1,000 a month. If the audit shows the saving would not comfortably cover the price, you are told that instead.'],
  pilot: ['What does $3,500 get me?', 'One AI employee, built for one job in your business, working on your actual clients by day 14, with your team okaying every message before it is sent. Plus a walkthrough with your team and a list of the next jobs worth handing over, in order.'],
  credit: ['What does “the $3,500 taken off” mean?', 'If you go ahead with a bigger build within 60 days, the whole $3,500 comes off its price.'],
  day30: ['What does it cost after day 30?', 'The first 30 days are included. Then it is $200 a month to keep it running, or it is moved onto your own accounts with a written guide.'],
  builds: ['Why do builds start at $25,000?', 'An AI operating system is one system your whole team logs into: every client file on one board, messages drafted for a person to approve, connections into the software you already use, and reports. That is 150 to 300 hours of work, and the price is set before it starts. Your first AI employee comes first so you never have to take that on trust.'],
  retainer: ['What is in the retainer, and what is not?', 'In: hosting, fixing anything that breaks, a set number of small changes each month, and the monthly report. Not in: new features, which are quoted separately so the monthly number never creeps. There is no minimum term.'],
  pay: ['When do I pay?', 'Your first AI employee is paid when it goes live. Builds take about a third on signing and the rest as working software is shown at each stage. Retainers are billed monthly.'],
  safe: ['Is my clients’ information safe?', 'It stays with providers hosting in Australia, is never used to train an AI model, and is covered by a confidentiality clause. Every record belongs to you.'],
  talk: ['Will it talk to my clients on its own?', 'Only as far as you decide. By default someone on your team okays every message before it goes out. Where it does answer directly, an AI receptionist taking calls after hours for example, it takes a message or passes the call to you when it cannot help, and you set what it is allowed to handle.'],
  software: ['Do I have to change my software?', 'No. It works with the software you already use, and the audit checks each system before anything is promised. Your calendar, inbox, job system and invoicing stay where they are.'],
  lockin: ['Is there any lock-in?', 'No. Retainers are month to month. Once a build is paid for you get a licence to its code that never ends, and your data is yours. When Herbert AI stops looking after a system, it is moved onto accounts in your name with a written guide, and nothing is switched off or held back.'],
  owns: ['Who owns the code and data?', 'Your data is yours: every record the system reads or stores belongs to you. Herbert AI keeps ownership of the code, and once a build is paid for you get a licence to use, copy and change it that never ends. While Herbert AI looks after the system it runs on Herbert AI’s accounts, hosted in Australia. When that ends it is moved onto accounts in your name with a written guide, and nothing is held back.'],
  stops: ['What happens if Herbert AI stops?', 'You keep a licence to the code that never ends and a written manual another developer can run it from. Nothing is switched off or held back.'],
}

// Which questions each page shows, in its order.
// /pilot: the audit, the cost, then clients and data, two runs of six.
export const PILOT = ['free', 'buy', 'job', 'pilot', 'late', 'credit', 'day30', 'safe', 'talk', 'software', 'stops', 'build']
// /pricing: the money questions, and what happens if Herbert AI stops, the
// question an owner asks before paying a one-person business; eight, so the two
// runs end level (Will, 4 Dec 2026: "All").
export const PRICING = ['free', 'buy', 'pilot', 'builds', 'retainer', 'pay', 'lockin', 'stops']
// /faq: every question, two runs of thirteen: the business and getting started,
// then money, data and what happens after.
export const FAQ = Object.keys(Q)

export const questions = (ids) => ids.map((id) => Q[id])

// The FAQPage structured data for a list of questions.
export const faqPage = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})
