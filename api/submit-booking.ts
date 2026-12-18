import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertBookingRequest } from './lib/appDb.js'
import { backendUnavailable, requirePost } from './lib/http.js'
import { notifyFormsInbox } from './lib/notifyFormsInbox.js'
import { isBackendConfigured } from './lib/supabaseAdmin.js'

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function toPgTime(label: string) {
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return null
  let hour = Number(match[1]) % 12
  if (match[3].toUpperCase() === 'PM') hour += 12
  return `${String(hour).padStart(2, '0')}:${match[2]}:00`
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)

  const body = (req.body ?? {}) as Record<string, unknown>
  const service = text(body.service) || (Array.isArray(body.services) ? text(body.services[0]) : '')
  const name = text(body.name)
  const email = text(body.email)
  const phone = text(body.phone)
  const notes = text(body.message) || text(body.notes)
  const location = text(body.location)
  const guestCount = Number(body.guest_count)
  const eventDate = text(body.event_date)
  const eventTime = toPgTime(text(body.event_time))

  if (!service || !name || !email || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || !eventTime) {
    return res.status(400).json({ error: 'Service, name, email, date, and time are required' })
  }
  if (!Number.isInteger(guestCount) || guestCount < 1 || !location) {
    return res.status(400).json({ error: 'Guest count and city are required' })
  }

  const stored = await insertBookingRequest({
    service,
    event_date: eventDate,
    event_time: eventTime,
    name,
    email,
    phone: phone || undefined,
    notes: notes || undefined,
    guest_count: guestCount,
    location,
  })
  if (!stored.stored) return res.status(500).json({ error: 'Could not save booking request' })

  const mailed = await notifyFormsInbox({
    subject: `Booking request: ${name} — ${eventDate}`,
    replyTo: email,
    text: [
      'New booking request',
      '',
      `Service: ${service}`,
      `When: ${eventDate} at ${text(body.event_time)}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      notes ? `\nNotes:\n${notes}` : '',
    ].filter(Boolean).join('\n'),
  })

  return res.status(201).json({ ok: true, emailed: mailed.sent })
}
