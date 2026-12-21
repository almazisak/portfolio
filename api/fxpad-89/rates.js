// FXPAD-89 rates endpoint: GET /api/fxpad-89/rates[?symbols=USD,KZT,EUR]
//
// One source of rates for the web converter (/fxpad-89) and the FXPAD-89
// hardware (ESP32). Rates are USD-based and refresh once a day upstream, so the
// response is cached on Vercel's CDN for an hour and served stale for a day
// while it revalidates. Upstream is called at most about once an hour.
//
// Primary source: ExchangeRate-API open access (free, no key, attribution
// required: the converter credits it in Settings).
// Fallback: fawazahmed0/exchange-api via jsDelivr (free, no key, no limits).

const PRIMARY = 'https://open.er-api.com/v6/latest/USD'
const FALLBACK = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json'
const TIMEOUT_MS = 6000

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
  return res.json()
}

async function fromPrimary() {
  const data = await getJson(PRIMARY)
  if (data.result !== 'success' || !data.rates) throw new Error('primary: bad payload')
  return {
    updatedAt: new Date(data.time_last_update_unix * 1000).toISOString(),
    nextUpdateAt: new Date(data.time_next_update_unix * 1000).toISOString(),
    source: { name: 'ExchangeRate-API', url: 'https://www.exchangerate-api.com' },
    rates: data.rates,
  }
}

async function fromFallback() {
  const data = await getJson(FALLBACK)
  if (!data.usd) throw new Error('fallback: bad payload')
  const rates = {}
  for (const [code, value] of Object.entries(data.usd)) {
    // The fallback also lists crypto and metals; keep ISO-like 3-letter codes only.
    if (/^[a-z]{3}$/.test(code) && Number.isFinite(value) && value > 0) rates[code.toUpperCase()] = value
  }
  rates.USD = 1
  return {
    updatedAt: new Date(`${data.date}T00:00:00Z`).toISOString(),
    nextUpdateAt: null,
    source: { name: 'Exchange API (fawazahmed0)', url: 'https://github.com/fawazahmed0/exchange-api' },
    rates,
  }
}

export async function GET(request) {
  // No CORS header on purpose: the provider's terms allow caching and use in our
  // own apps (the web converter on this origin and the device), not redistribution.
  const headers = { 'Content-Type': 'application/json; charset=utf-8' }

  let payload
  try {
    payload = await fromPrimary()
  } catch (primaryError) {
    try {
      payload = await fromFallback()
    } catch (fallbackError) {
      console.error('fxpad-89 rates failed', primaryError, fallbackError)
      return new Response(JSON.stringify({ error: 'rates_unavailable' }), {
        status: 503,
        headers: { ...headers, 'Cache-Control': 'no-store' },
      })
    }
  }

  // ?symbols=USD,KZT keeps the answer small for the device.
  const symbols = new URL(request.url).searchParams.get('symbols')
  if (symbols) {
    const wanted = symbols.toUpperCase().split(',').map((s) => s.trim())
    payload.rates = Object.fromEntries(wanted.filter((c) => c in payload.rates).map((c) => [c, payload.rates[c]]))
  }

  return new Response(JSON.stringify({ base: 'USD', ...payload }), {
    status: 200,
    headers: {
      ...headers,
      'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
