import type { VercelRequest, VercelResponse } from '@vercel/node'

import { bearerToken, requireAdminUser } from '../lib/adminAuth.js'
import {
  listBookingRequests,
  listContactSubmissions,
  listNewsletterSignups,
  listSignedAgreements,
} from '../lib/adminDb.js'
import { methodNotAllowed } from '../lib/http.js'
import { getSupabaseForUser } from '../lib/supabaseAdmin.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET'])

  const user = await requireAdminUser(req, res)
  if (!user) return

  const token = bearerToken(req)
  const supabase = token ? getSupabaseForUser(token) : null
  if (!supabase) {
    return res.status(503).json({ error: 'Auth not configured on server' })
  }

  const [bookings, contacts, signups, agreements] = await Promise.all([
    listBookingRequests(supabase),
    listContactSubmissions(supabase),
    listNewsletterSignups(supabase),
    listSignedAgreements(supabase),
  ])

  if (!bookings || !contacts || !signups || !agreements) {
    return res.status(500).json({
      error: 'The database blocked this read. In the Supabase SQL editor, run supabase/migrations/002_dashboard_read.sql, then refresh.',
    })
  }

  return res.status(200).json({
    bookings,
    contacts,
    signups,
    agreements,
    loadedAt: new Date().toISOString(),
  })
}
