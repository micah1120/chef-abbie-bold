import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertContactSubmission } from './lib/appDb.js'
import { backendUnavailable, requirePost } from './lib/http.js'
import { notifyFormsInbox } from './lib/notifyFormsInbox.js'
import { isBackendConfigured } from './lib/supabaseAdmin.js'

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)

  const body = (req.body ?? {}) as Record<string, unknown>
  const name = text(body.name)
  const email = text(body.email)
  const message = text(body.message) || "—"
  const phone = text(body.phone)
  const services = Array.isArray(body.services) ? body.services.map(text).filter(Boolean).join(', ') : text(body.services)
  const eventDate = text(body.event_date)
  const location = text(body.location)
  const guestCount = Number(body.guest_count)

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' })
  }

  const stored = await insertContactSubmission({
    name,
    email,
    message,
    phone: phone || undefined,
    services: services || undefined,
    event_date: eventDate || undefined,
    guest_count: Number.isFinite(guestCount) ? guestCount : undefined,
    location: location || undefined,
  })
  if (!stored.stored) return res.status(500).json({ error: 'Could not save submission' })

  const mailed = await notifyFormsInbox({
    subject: `Contact form: ${name}`,
    replyTo: email,
    text: [
      'New contact message',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      services ? `Services: ${services}` : '',
      eventDate ? `Event date: ${eventDate}` : '',
      Number.isFinite(guestCount) ? `Guests: ${guestCount}` : '',
      location ? `Location: ${location}` : '',
      '',
      message,
    ].filter(Boolean).join('\n'),
  })

  return res.status(201).json({ ok: true, emailed: mailed.sent })
}
