// Records an unsubscribe from a cold email (11 Dec 2026). Two callers:
//   - the button on /unsubscribe/<token>, a plain form post, answered with a
//     303 back to that page (?done=1, or ?error=1 when the write failed);
//   - a mail app's one-click unsubscribe (RFC 8058), which posts the body
//     List-Unsubscribe=One-Click to the URL in the email's List-Unsubscribe
//     header, answered with a short plain text reply.
// The row goes in email_unsubscribes in Supabase project pfraycnlwonyppwhaxkf,
// which the cold email engine reads before it sends. Row level security lets
// the publishable key insert a well-formed token and do nothing else, and a
// token already there comes back 409, which means already unsubscribed.
//
// GET records nothing and goes to the page, since mail scanners open every link.
// Nobody is told they are unsubscribed unless the row was written.

const TOKEN = /^[a-z0-9]{10}$/

function toPage(token, query = '') {
  return new Response(null, {
    status: 303,
    headers: { Location: `/unsubscribe/${encodeURIComponent(token)}${query}` },
  })
}

function text(body, status) {
  return new Response(`${body}\n`, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

// RFC 8058: the body is List-Unsubscribe=One-Click, form encoded (Gmail) or as
// multipart form data. The page's own form posts no fields.
async function isOneClick(request) {
  const type = request.headers.get('content-type') || ''
  if (!/application\/x-www-form-urlencoded|multipart\/form-data/i.test(type)) return false
  try {
    const form = await request.formData()
    return form.get('List-Unsubscribe') === 'One-Click'
  } catch {
    return false
  }
}

// True only when the row is in the table: 201 written now, 409 written before.
async function record(token, via) {
  const url = process.env.UNSUBSCRIBE_SUPABASE_URL
  const key = process.env.UNSUBSCRIBE_SUPABASE_KEY
  if (!url || !key) {
    console.error('[api/unsubscribe] UNSUBSCRIBE_SUPABASE_URL or UNSUBSCRIBE_SUPABASE_KEY is not set; nothing recorded')
    return false
  }
  try {
    // A publishable key (sb_publishable_) goes in the apikey header only, never as a Bearer token.
    const res = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/email_unsubscribes`, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ token, via }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (res.status === 201 || res.status === 409) return true
    const detail = await res.text().catch(() => '')
    console.error('[api/unsubscribe] insert returned', res.status, detail.slice(0, 300))
    return false
  } catch (err) {
    console.error('[api/unsubscribe] store unreachable:', err?.message)
    return false
  }
}

export async function POST(request, { params }) {
  const { token } = await params
  const oneClick = await isOneClick(request)

  if (!TOKEN.test(token)) return oneClick ? text('This link is not valid.', 400) : toPage(token)

  const saved = await record(token, oneClick ? 'one_click' : 'page')
  if (oneClick) return saved ? text('Unsubscribed.', 200) : text('That did not save. Try again.', 500)
  return toPage(token, saved ? '?done=1' : '?error=1')
}

export async function GET(request, { params }) {
  const { token } = await params
  return toPage(token)
}
