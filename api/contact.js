import nodemailer from 'nodemailer'

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5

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

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function getSmtpConfig() {
  const user = process.env.ZOHO_SMTP_USER
  const pass = process.env.ZOHO_SMTP_PASS
  const to = process.env.CONTACT_TO_EMAIL || user
  const host = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in'
  const port = Number(process.env.ZOHO_SMTP_PORT || 465)

  if (!user || !pass || !to) return null

  return {
    user,
    pass,
    to,
    host,
    port,
    secure: port === 465,
  }
}

function buildEmail({ name, email, company, service, message }) {
  const subject = `New FluxIQ Data inquiry from ${name}`
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Company', company || 'Not provided'],
    ['Service', service || 'Not selected'],
  ]

  const text = [
    'New website contact form submission',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    message,
  ].join('\n')

  const htmlRows = rows
    .map(([label, value]) => `
      <tr>
        <td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:700;color:#0f172a;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;border:1px solid #e2e8f0;color:#334155;">${escapeHtml(value)}</td>
      </tr>
    `)
    .join('')

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#0f172a;">
      <h2 style="margin:0 0 16px;">New FluxIQ Data inquiry</h2>
      <table style="border-collapse:collapse;margin-bottom:18px;">${htmlRows}</table>
      <p style="font-weight:700;margin:0 0 8px;">Message</p>
      <div style="white-space:pre-wrap;border:1px solid #e2e8f0;border-radius:10px;padding:14px;background:#f8fafc;color:#334155;">${escapeHtml(message)}</div>
    </div>
  `

  return { subject, text, html }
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

  let body
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
  } catch {
    return res.status(400).json({ error: 'Invalid request body.' })
  }

  if (clean(body.company_website, 200)) {
    return res.status(200).json({ ok: true })
  }

  const name = clean(body.name, 120)
  const email = clean(body.email, 180)
  const company = clean(body.company, 180)
  const service = clean(body.service, 180)
  const message = clean(body.message, 4000)

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  const smtp = getSmtpConfig()
  if (!smtp) {
    console.error('Zoho SMTP environment variables are not configured')
    return res.status(500).json({ error: 'Server is not configured to send messages yet.' })
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  })

  const emailContent = buildEmail({ name, email, company, service, message })

  try {
    await transporter.sendMail({
      from: `"FluxIQ Data Website" <${smtp.user}>`,
      to: smtp.to,
      replyTo: email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Zoho SMTP delivery error:', err)
    return res.status(502).json({ error: 'Failed to deliver message. Please email us directly at hello@fluxiqdata.com.' })
  }
}
