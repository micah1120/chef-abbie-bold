import type { SupabaseClient } from '@supabase/supabase-js'

const LIST_LIMIT = 250

export async function listBookingRequests(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('booking_requests')
    .select('id, service, event_date, event_time, name, first_name, last_name, email, phone, notes, status, created_at')
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)
  if (error) {
    console.error('listBookingRequests', error.message)
    return null
  }
  return data ?? []
}

export async function listContactSubmissions(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('contact_submissions')
    .select('id, name, email, phone, message, services, event_date, guest_count, location, created_at')
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)
  if (error) {
    console.error('listContactSubmissions', error.message)
    return null
  }
  return data ?? []
}

export async function listNewsletterSignups(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('newsletter_signups')
    .select('id, email, created_at')
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)
  if (error) {
    console.error('listNewsletterSignups', error.message)
    return null
  }
  return data ?? []
}

export async function listSignedAgreements(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('signed_agreements')
    .select('id, service, tier, signer_name, signer_email, phone, event_date, guest_count, location, notes, service_subtotal_usd, deposit_usd, deposit_status, signature_data_url, signed_at, created_at')
    .order('signed_at', { ascending: false })
    .limit(LIST_LIMIT)
  if (error) {
    console.error('listSignedAgreements', error.message)
    return null
  }
  return data ?? []
}
