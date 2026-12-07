import SourceFields from '../SourceFields'
import PhoneField from './PhoneField'

// The free AI audit booking form, the one form on the site: /pilot's first
// section and the close every page ends on (audit-close.js) both draw it, so
// they never drift (Will, 20 Oct 2026, picked the form on the homepage: "3").
// Same endpoint, hidden fields, attribution (SourceFields) and honeypot
// everywhere. The page in the email subject is read from the URL, not typed
// per page, since hand-typed names drifted ("home" on one, "/pilot" on
// another; Will, 8 Dec 2026). `spot` says which copy on the page it was.
//
// The "Runs itself" charter card on the paper ground, the same on the
// homepage and /pilot (20 Oct 2026). `message` adds the required "job everyone
// hates doing" box (/pilot asks it; the homepage keeps to four fields);
// message="optional" shows the box without requiring it (a lab option, 22 Nov 2026). The
// button uses the hero's words and carries no small print (Will, 20 Oct 2026).

// No auto-reply from the form (Will, 9 Nov 2026): the dashboard's own first
// email, which says a call to book the audit is coming, is the one reply, so
// a lead no longer gets two near-identical emails minutes apart.

const L = {
  grid: 'grid sm:grid-cols-2 gap-4',
  label: 'block text-[12.5px] text-[#666] mb-1.5',
  input: 'w-full px-3.5 py-3 bg-white border border-[#111]/15 rounded-[10px] text-[16px] text-[#111] placeholder:text-[#999] focus:border-[#111] focus:outline-none transition-colors',
  button: 'mt-5 inline-flex items-center gap-2 bg-[#111] text-white rounded-[10px] px-6 py-3.5 text-[16px] font-medium hover:bg-[#2a2a2a] transition-colors',
  cta: 'Book a free AI audit',
}

const FIELDS = [
  { id: 'name', label: 'Your name', type: 'text', placeholder: 'Your name' },
  { id: 'business', label: 'Business name', type: 'text', placeholder: 'Your business' },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'you@business.com' },
  // The country code comes first and is chosen from a list (PhoneField).
  { id: 'phone', label: 'Phone', type: 'tel' },
]

// idPrefix keeps the field ids unique when one page carries two copies of the
// form (/pilot's first section and its end, 22 Nov 2026); the field names, and
// so what arrives, are the same.
export default function AuditForm({ message = true, idPrefix = '', spot = 'top' }) {
  return (
    <form action="https://api.web3forms.com/submit" method="POST">
      <input type="hidden" name="access_key" value="f3618e04-e007-4ee9-a80d-f96e3cc8d481" />
      <input type="hidden" name="from_name" value="Herbert AI · AI audit" />
      <input type="hidden" name="redirect" value="https://herbert-aisolutions.com/pilot/thanks" />
      {/* Honeypot for spam */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className={L.grid}>
        {FIELDS.map((f) => (
          <div key={f.id}>
            <label htmlFor={idPrefix + f.id} className={L.label}>{f.label}</label>
            {f.id === 'phone'
              ? <PhoneField id={idPrefix + f.id} inputClass={L.input} />
              : <input id={idPrefix + f.id} name={f.id} type={f.type} required placeholder={f.placeholder} className={L.input} />}
          </div>
        ))}
      </div>

      {message && (
        <div className="mt-4">
          <label htmlFor={idPrefix + 'message'} className={`${L.label} text-pretty`}>
            What&apos;s the job in your office everyone hates doing?{message === 'optional' && <span className="text-[#999]"> (optional)</span>}
          </label>
          <textarea
            id={idPrefix + 'message'}
            name="message"
            required={message !== 'optional'}
            rows={3}
            // Tall enough on phones to show the whole example, which wraps to five lines at 320.
            className={`${L.input} max-sm:min-h-[150px]`}
            placeholder="e.g. Chasing clients for documents, then copying the details into our system, then emailing everyone an update."
          />
        </div>
      )}

      {/* After the typed fields, so the email reads their details first. */}
      <SourceFields service="AI audit" spot={spot} />

      <button type="submit" className={L.button}>
        {L.cta} <span aria-hidden>&rarr;</span>
      </button>
    </form>
  )
}
