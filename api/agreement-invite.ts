import type { VercelRequest, VercelResponse } from '@vercel/node'

import { unpackInquiryNotes } from '../src/lib/agreementInvite.js'
import { backendUnavailable, methodNotAllowed } from './lib/http.js'
import { getSupabaseAdmin, isBackendConfigured } from './lib/supabaseAdmin.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function dateOnly(value: unknown) {
  const raw = value instanceof Date ? value.toISOString() : text(value)
  return /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : ''
}

function guestsFrom(partySize: unknown, contactGuests: unknown) {
  if (typeof partySize === 'number' && Number.isInteger(partySize) && partySize > 0) return partySize
  if (typeof partySize === 'string' && /^\d+$/.test(partySize)) return Number(partySize)
  if (typeof contactGuests === 'number' && Number.isInteger(contactGuests) && contactGuests > 0) return contactGuests
  return null
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET'])
  if (!isBackendConfigured()) return backendUnavailable(res)

  const query = req.query.booking
  const id = Array.isArray(query) ? query[0] : query
  if (!id || !UUID.test(id)) return res.status(400).json({ error: 'That inquiry link is not valid' })

  const supabase = getSupabaseAdmin()
  if (!supabase) return backendUnavailable(res)

  const { data, error } = await supabase
    .from('booking_requests')
    .select('id, name, first_name, last_name, email, phone, service, event_date, event_time, notes, party_size')
    .eq('id', id)
    .maybeSingle()
  if (error || !data) return res.status(404).json({ error: 'That inquiry could not be found' })

  const bookingDate = dateOnly(data.event_date)
  let contact: { guest_count?: number | null; location?: string | null; message?: string | null } | null = null
  if (data.email && bookingDate) {
    const { data: contacts } = await supabase
      .from('contact_submissions')
      .select('guest_count, location, message, event_date, created_at')
      .ilike('email', data.email)
      .order('created_at', { ascending: false })
      .limit(8)
    contact = (contacts || []).find((row) => dateOnly(row.event_date) === bookingDate) || null
  }

  const savedNotes = unpackInquiryNotes(data.notes)
  const name = text(data.name) || [data.first_name, data.last_name].filter((part) => part && part !== '—').join(' ')

  return res.status(200).json({
    ok: true,
    inquiry: {
      id: data.id,
      service: text(data.service),
      name,
      email: text(data.email),
      phone: text(data.phone),
      event_date: bookingDate,
      event_time: text(data.event_time).slice(0, 5),
      guest_count: guestsFrom(data.party_size, contact?.guest_count),
      location: savedNotes.location || text(contact?.location),
      notes: savedNotes.notes || text(contact?.message),
    },
  })
}
