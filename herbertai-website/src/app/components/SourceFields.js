'use client'

import { useEffect, useRef, useState } from 'react'
import { TOUCH_KEYS, recordFirstTouch, pageName, cameFrom } from './attribution'

/**
 * Where an enquiry came from, for the audit form. Every copy of the form, on
 * every page, sends the same lines in the same words (8 Dec 2026):
 *
 *   subject     New AI audit request · Home      (the page, read from the URL)
 *   page        Home, form at the end of the page
 *   came_from   linkedin.com / Google ad / Cold email (venues) / Not known: ...
 *   first_page  the first page of their visit, when it was not this one
 *   utm_*, gclid  as they arrived, when there were any
 *
 * web3forms puts every field into the email in form order, so these sit after
 * the fields the visitor typed. On submit the same enquiry also goes to
 * /api/lead so Herbert Reach stores it with the same attribution, unless the
 * spam trap was ticked. Never blocks or delays the real submit.
 */

const SUBJECT = 'New AI audit request'

// A form's own `name` attribute shadows an input called "name", so the input
// has to be reached through form.elements.
const val = (form, id) => form.elements.namedItem(id)?.value || ''

export default function SourceFields({ service = 'AI audit', spot = 'top' }) {
  const [info, setInfo] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const path = window.location.pathname
    const touch = recordFirstTouch()
    const where = spot === 'end' ? 'form at the end of the page' : 'form at the top of the page'
    const next = {
      subject: `${SUBJECT} · ${pageName(path)}`,
      page: `${pageName(path)}, ${where}`,
      came_from: cameFrom(touch),
      first_page: touch.landing_page && touch.landing_page !== path ? pageName(touch.landing_page) : '',
      tags: Object.fromEntries(TOUCH_KEYS.filter(k => touch[k]).map(k => [k, touch[k]])),
    }
    // Deferred so the state update is not synchronous inside the effect
    // (react-hooks/set-state-in-effect); the server-rendered values are the
    // plain subject and nothing else, so there is nothing to mismatch.
    const timer = setTimeout(() => setInfo(next), 0)
    const form = ref.current?.form
    if (!form) return () => clearTimeout(timer)
    const notify = () => {
      // The spam trap: a person never sees this box, so a ticked one is a bot.
      if (form.elements.namedItem('botcheck')?.checked) return
      try {
        const body = JSON.stringify({
          name: val(form, 'name'),
          business: val(form, 'business'),
          email: val(form, 'email'),
          phone: val(form, 'phone'),
          message: val(form, 'message'),
          service,
          page: path,
          form_position: spot,
          came_from: next.came_from,
          landing_page: touch.landing_page || '',
          first_referrer: touch.first_referrer || '',
          ...next.tags,
        })
        fetch('/api/lead', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body,
          keepalive: true,
        }).catch(() => {})
      } catch {
        // Never block the real submit.
      }
    }
    form.addEventListener('submit', notify)
    return () => {
      clearTimeout(timer)
      form.removeEventListener('submit', notify)
    }
  }, [service, spot])

  return (
    <>
      <input ref={ref} type="hidden" name="subject" value={info?.subject || SUBJECT} readOnly />
      {info && (
        <>
          <input type="hidden" name="page" value={info.page} readOnly />
          <input type="hidden" name="came_from" value={info.came_from} readOnly />
          {info.first_page && <input type="hidden" name="first_page" value={info.first_page} readOnly />}
          {Object.entries(info.tags).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} readOnly />)}
        </>
      )}
    </>
  )
}
