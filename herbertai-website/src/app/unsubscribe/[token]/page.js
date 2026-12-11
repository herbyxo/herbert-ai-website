import { H1, Section } from '../../components/site/kit'

// /unsubscribe/<token>, the link at the foot of every cold email (11 Dec 2026).
// The token is the one the cold email engine made for that address: ten
// lowercase letters and digits. Not a site page: not indexed, not in the
// sitemap (seo-routes.json) and not in the header.
//
// Loading this page records nothing. Mail security scanners open every link in
// an email, so a page that unsubscribed on load would unsubscribe people who
// never clicked. The button posts a plain form to /api/unsubscribe/<token>,
// which works with JavaScript off; that route writes the row and sends the
// person back here with ?done=1, or with ?error=1 when the write failed.

export const metadata = {
  title: 'Unsubscribe',
  description: 'Stop emails from Herbert AI.',
  robots: { index: false, follow: false },
}

const TOKEN = /^[a-z0-9]{10}$/

const LINE = 'mt-7 max-w-[56ch] text-[18px] leading-[1.55] text-[#555] text-pretty'
// The audit form's button (AuditForm.js), so the one action here looks like the site's other one.
const BUTTON =
  'inline-flex items-center gap-2 bg-[#111] text-white rounded-[10px] px-6 py-3.5 text-[16px] font-medium hover:bg-[#2a2a2a] transition-colors'

export default async function Unsubscribe({ params, searchParams }) {
  const { token } = await params
  const query = await searchParams
  const valid = TOKEN.test(token)
  const done = valid && query.done === '1'
  const failed = valid && !done && query.error === '1'

  return (
    <Section first>
      <div className="min-h-[52vh] flex flex-col justify-center">
        <H1>{done ? 'Unsubscribed' : 'Unsubscribe'}</H1>
        {!valid && <p className={LINE}>This link is not valid.</p>}
        {done && <p className={LINE}>Herbert AI will not email you again.</p>}
        {valid && !done && (
          <>
            <p className={LINE}>Herbert AI will stop emailing this address.</p>
            {failed && (
              <p role="alert" className="mt-4 max-w-[56ch] text-[18px] leading-[1.55] font-medium text-[#111]">
                That did not save. Try again.
              </p>
            )}
            <form method="post" action={`/api/unsubscribe/${token}`} className="mt-9">
              <button type="submit" className={BUTTON}>Unsubscribe</button>
            </form>
          </>
        )}
      </div>
    </Section>
  )
}
