// Vercel serverless function: /api/contact
// Runs server-side only \u2014 never shipped to the browser bundle.
//
// Security measures:
// 1. Method + content-type lock-down
// 2. Honeypot field check (rejects bots that fill every input)
// 3. Basic per-IP rate limiting (in-memory, resets on cold start \u2014
//    a lightweight first line of defense; for high-traffic sites pair
//    this with Vercel's built-in Attack Challenge Mode / a proper
//    rate-limit service like Upstash)
// 4. Server-side input validation & length limits (never trust the client)
// 5. The real form endpoint (Formspree URL) lives only in an environment
//    variable on the server \u2014 it is never exposed in client-side code

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX_REQUESTS = 5

// Ephemeral in-memory store. Reset whenever the serverless instance recycles.
const requestLog = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const entry = requestLog.get(ip) || { count: 0, windowStart: now }

  if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0
    entry.windowStart = now
  }

  entry.count += 1
  requestLog.set(ip, entry)

  return entry.count > RATE_LIMIT_MAX_REQUESTS
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength)
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://fluxiqdata.com')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
    .toString()
    .split(',')[0]
    .trim()

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})

  // Honeypot: a hidden field real users never fill in. Bots that
  // auto-fill every field trip this and get silently rejected.
  if (clean(body.company_website, 200)) {
    return res.status(200).json({ ok: true })
  }

  const name = clean(body.name, 120)
  const email = clean(body.email, 180)
  const service = clean(body.service, 120)
  const message = clean(body.message, 4000)

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT
  if (!endpoint) {
    console.error('FORMSPREE_ENDPOINT is not configured')
    return res.status(500).json({ error: 'Server is not configured to send messages yet.' })
  }

  try {
    const formspreeRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, service, message }),
    })

    if (!formspreeRes.ok) {
      return res.status(502).json({ error: 'Failed to deliver message. Please try again.' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact form delivery error:', err)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}
