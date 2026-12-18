import { getSupabaseAdmin } from './supabaseAdmin.js'

export type ContactRow = {
  name: string
  email: string
  message: string
  phone?: string
  services?: string
  event_date?: string
  guest_count?: number
  location?: string
}

export type BookingRow = {
  service: string
  event_date: string
  event_time: string
  name: string
  email: string
  phone?: string
  notes?: string
  guest_count?: number
  location?: string
}

export type AgreementRow = {
  service: string
  signer_name: string
  signer_email: string
  phone?: string
  event_date?: string
  guest_count?: number
  location?: string
  notes?: string
  signature_data_url: string
  signed_at: string
}

function splitName(name: string) {
  const parts = name.trim().split(/\s+/)
  return {
    first_name: parts[0] || name,
    last_name: parts.slice(1).join(' ') || '—',
  }
}

export async function insertContactSubmission(row: ContactRow): Promise<{ stored: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }

  const { error } = await supabase.from('contact_submissions').insert({
    name: row.name,
    email: row.email,
    message: row.message,
    phone: row.phone?.trim() || null,
    services: row.services || null,
    event_date: row.event_date || null,
    guest_count: row.guest_count ?? null,
    location: row.location || null,
  })

  if (error) {
    console.error('insertContactSubmission', error.message)
    return { stored: false }
  }
  return { stored: true }
}

export async function insertBookingRequest(row: BookingRow): Promise<{ stored: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }
  const names = splitName(row.name)

  const { error } = await supabase.from('booking_requests').insert({
    service: row.service,
    party_size: row.guest_count ? String(row.guest_count) : 'small',
    event_date: row.event_date,
    event_time: row.event_time,
    name: row.name,
    first_name: names.first_name,
    last_name: names.last_name,
    email: row.email,
    phone: row.phone?.trim() || null,
    notes: [row.location?.trim() ? `City: ${row.location.trim()}` : '', row.notes?.trim() || ''].filter(Boolean).join('\n') || null,
    status: 'new',
  })

  if (error) {
    console.error('insertBookingRequest', error.message)
    return { stored: false }
  }
  return { stored: true }
}

export async function insertNewsletterSignup(
  email: string,
): Promise<{ stored: boolean; duplicate: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false, duplicate: false }

  const { error } = await supabase.from('newsletter_signups').insert({ email })
  if (error) {
    if (error.code === '23505') return { stored: true, duplicate: true }
    console.error('insertNewsletterSignup', error.message)
    return { stored: false, duplicate: false }
  }
  return { stored: true, duplicate: false }
}

export async function insertSignedAgreement(row: AgreementRow & {
  menu_style?: string
  subtotal_usd?: number
  deposit_usd?: number
  booking_request_id?: string
}): Promise<{ stored: boolean; id?: string }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }

  const { data, error } = await supabase.from('signed_agreements').insert({
    booking_request_id: row.booking_request_id || null,
    service: row.service,
    tier: row.menu_style || null,
    guest_count: row.guest_count ?? null,
    signer_name: row.signer_name,
    signer_email: row.signer_email,
    phone: row.phone || null,
    event_date: row.event_date || null,
    location: row.location || null,
    notes: row.notes || null,
    service_subtotal_usd: row.subtotal_usd ?? 0,
    deposit_usd: row.deposit_usd ?? 0,
    deposit_status: 'awaiting_terminal',
    signature_data_url: row.signature_data_url,
    signed_at: row.signed_at,
  }).select('id').single()

  if (error) {
    console.error('insertSignedAgreement', error.message)
    return { stored: false }
  }
  return { stored: true, id: data?.id }
}
