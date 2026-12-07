// Where a visitor first came from, kept for the enquiry form (8 Dec 2026).
//
// Before this the form only remembered a first visit when the URL carried
// utm tags or a gclid. Everyone else got the browser's referrer at the moment
// the form's page loaded, which is often this site's own home page, and a
// visitor with no referrer got no line at all. So one enquiry said
// "first_referrer: https://herbert-aisolutions.com/" and the next said
// nothing (Will, 8 Dec 2026: "I don't know why there's a difference between
// the two").
//
// Now the first page load of any visit records the first touch: the page they
// landed on, the site that sent them (never this site), and any utm tags or
// gclid. A later visit from an ad or an email adds its tags to a first touch
// that had none, so a paid or emailed click is never lost behind an earlier
// plain visit. Every enquiry then carries a "came from" line, even when the
// answer is that nothing says.

export const TOUCH_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid']
const STORE = 'hai_first_touch'
const OWN = /(^|\.)herbert-aisolutions\.com$/

function isOwn(host) {
  return host === window.location.hostname || OWN.test(host)
}

function externalReferrer() {
  const r = document.referrer
  if (!r) return ''
  try {
    return isOwn(new URL(r).hostname) ? '' : r.slice(0, 500)
  } catch {
    return ''
  }
}

// Reads and, on a visitor's first page load, writes the first touch. Safe to
// call on every page and from every form: the stored record is only ever
// created once and only ever gains tags it was missing.
export function recordFirstTouch() {
  const tags = {}
  let fresh = {}
  try {
    const params = new URLSearchParams(window.location.search)
    for (const k of TOUCH_KEYS) {
      const v = params.get(k)
      if (v) tags[k] = v.slice(0, 200)
    }
    fresh = { ...tags, landing_page: window.location.pathname, first_referrer: externalReferrer() }
  } catch {
    return {}
  }
  try {
    let stored = null
    try { stored = JSON.parse(localStorage.getItem(STORE) || 'null') } catch { stored = null }
    if (stored && typeof stored === 'object') {
      if (Object.keys(tags).length && !TOUCH_KEYS.some(k => stored[k])) {
        stored = { ...stored, ...tags }
        localStorage.setItem(STORE, JSON.stringify(stored))
      }
      return stored
    }
    localStorage.setItem(STORE, JSON.stringify(fresh))
  } catch {
    // Storage blocked (private mode, a strict browser): this page's own view
    // is still better than nothing.
  }
  return fresh
}

// The page as a person reads it in an email subject or a lead.
export function pageName(path) {
  return !path || path === '/' ? 'Home' : path
}

// One plain line for where the visitor came from.
export function cameFrom(touch = {}) {
  if (touch.gclid) return 'Google ad'
  if (touch.utm_source) {
    if (touch.utm_source === 'coldemail') return `Cold email${touch.utm_campaign ? ` (${touch.utm_campaign})` : ''}`
    return [touch.utm_source, touch.utm_medium, touch.utm_campaign].filter(Boolean).join(' / ')
  }
  if (touch.first_referrer) {
    try {
      const host = new URL(touch.first_referrer).hostname
      // A record kept before 8 Dec 2026 can still hold this site as its referrer.
      if (!isOwn(host)) return host.replace(/^www\./, '')
    } catch {
      return touch.first_referrer
    }
  }
  return 'Not known: typed in, a bookmark, or an app or email that hides it'
}
