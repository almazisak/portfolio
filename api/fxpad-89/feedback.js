// FXPAD-89 feedback endpoint: POST /api/fxpad-89/feedback
//
// Takes one free-form message from the converter's "Bug or idea" form and adds
// it as a row to a private Google Sheet. The sheet has its own small Apps
// Script web app (source: feedback-sheet.gs.txt next to this file) that
// appends the row, so no Google keys live here.
//
// Needs one environment variable in Vercel:
//   FXPAD_FEEDBACK_SHEET_URL  the web app's address, https://script.google.com/macros/s/…/exec

const TIMEOUT_MS = 12000 // a sleeping script takes a few seconds to start
const MAX_BODY = 16000
const MAX_TEXT = 2000
const MAX_CONTACT = 120

// Brake on floods: per sender and in total, per warm instance. Memory is not
// shared between instances, so this slows spam down rather than rules it out.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_SENDER = 5
const MAX_TOTAL = 40
let hits = []

function allowed(sender) {
  const now = Date.now()
  hits = hits.filter((h) => now - h.at < WINDOW_MS)
  if (hits.length >= MAX_TOTAL) return false
  if (hits.filter((h) => h.sender === sender).length >= MAX_PER_SENDER) return false
  hits.push({ sender, at: now })
  return true
}

const reply = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
})

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

// "iPhone OS 18_6 · Version/26.1" is enough to look for a bug
function browserOf(ua) {
  const system = ua.match(/iPhone OS [\d_]+|iPad; CPU OS [\d_]+|Android [\d.]+|Mac OS X [\d_.]+|Windows NT [\d.]+/)
  const browser = ua.match(/(?:CriOS|FxiOS|Firefox|Edg|Chrome|Version)\/[\d.]+/)
  return [system && system[0], browser && browser[0]].filter(Boolean).join(' · ') || 'unknown'
}

function sameOrigin(request) {
  try {
    return new URL(request.headers.get('origin')).host === request.headers.get('host')
  } catch {
    return false
  }
}

export async function POST(request) {
  // Only our own page may post
  if (!sameOrigin(request)) return reply(403, { error: 'forbidden' })

  let data
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return reply(413, { error: 'too_long' })
    data = JSON.parse(raw)
  } catch {
    return reply(400, { error: 'bad_request' })
  }
  if (!data || typeof data !== 'object') return reply(400, { error: 'bad_request' })

  // A field people never see: only bots fill it in. They get a "sent" too.
  if (data.website) return reply(200, { ok: true })

  const text = clean(data.text, MAX_TEXT)
  if (!text) return reply(400, { error: 'empty' })

  const sheet = process.env.FXPAD_FEEDBACK_SHEET_URL
  if (!sheet) {
    console.error('fxpad-89 feedback: the sheet is not connected')
    return reply(503, { error: 'unavailable' })
  }

  const sender = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (!allowed(sender)) return reply(429, { error: 'too_many' })

  const row = {
    text,
    contact: clean(data.contact, MAX_CONTACT).replace(/\s+/g, ' '),
    app: data.installed === true ? 'installed app' : 'browser tab',
    screen: /^\d{2,5}x\d{2,5}$/.test(data.screen) ? data.screen : '',
    browser: browserOf(request.headers.get('user-agent') || ''),
  }

  try {
    const res = await fetch(sheet, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    // A script that fails answers 200 with an HTML page, so ask for its own "ok"
    const answer = await res.json().catch(() => null)
    if (!res.ok || !answer || answer.ok !== true) {
      console.error('fxpad-89 feedback: the sheet refused', res.status)
      return reply(502, { error: 'not_delivered' })
    }
  } catch (error) {
    // The name only: never let the script's address into the logs
    console.error('fxpad-89 feedback: the sheet is unreachable', error.name)
    return reply(502, { error: 'not_delivered' })
  }
  return reply(200, { ok: true })
}
