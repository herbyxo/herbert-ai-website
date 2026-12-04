import { OG_IMAGE } from '@/app/components/site/og'
import { JsonLd, breadcrumbs } from '@/app/components/site/schema'
import { Label, H1, Section, TextLink } from '../components/site/kit'
import Questions from '../components/site/pilot-questions'
import AuditClose from '../components/site/audit-close'
import { questions, faqPage, FAQ as ALL } from '../components/site/questions'

export const metadata = {
  title: 'FAQ | pricing, timelines & process',
  description:
    'Common questions about Herbert AI, custom software and AI for small businesses in Adelaide: what gets built, the free audit, your first AI employee, timelines, pricing, lock-in, ownership, and getting started.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'FAQ | Custom software and AI for small business · Herbert AI',
    description:
      'Common questions about the free AI audit, your first AI employee, pricing, ownership, and how working with Herbert AI in Adelaide goes.',
    url: '/faq',
    images: [OG_IMAGE],
  },
}

// /faq on the charter (hands-off pass, 22 Nov 2026). Every question the site
// answers, folded the way /pilot's are, so questions look and work one way
// across the site and a reader scans the lines for theirs. Since 4 Dec 2026 the
// questions come from the one list every page shares (questions.js, Will: "yes,
// do the one file"), and this page shows all of them, so the FAQPage data is
// here and on no other page.
const faqs = questions(ALL)
const faqJsonLd = faqPage(faqs)

export default function FAQ() {
  return (
    <>
      <JsonLd data={breadcrumbs([['FAQ', '/faq']])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Section first>
        <Label>FAQ</Label>
        <H1>What owners ask.</H1>
        <Questions items={faqs} />
        <p className="mt-8">
          <TextLink href="mailto:hello@herbert-aisolutions.com">Email a question</TextLink>
        </p>
      </Section>

      <AuditClose source="/faq (end)" />
    </>
  )
}
