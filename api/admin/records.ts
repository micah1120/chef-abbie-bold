import type { VercelRequest, VercelResponse } from '@vercel/node'

import { requireAdminUser } from '../lib/adminAuth.js'
import { backendUnavailable, requirePost } from '../lib/http.js'
import { getSupabaseAdmin, isBackendConfigured } from '../lib/supabaseAdmin.js'
import { prepareRecord } from '../../src/lib/dashboardRecords.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const TABLES = ['booking_requests', 'contact_submissions', 'newsletter_signups', 'signed_agreements']

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)
  const user = await requireAdminUser(req, res)
  if (!user) return

  const body = (req.body ?? {}) as Record<string, unknown>
  const action = typeof body.action === 'string' ? body.action : ''
  const table = typeof body.table === 'string' ? body.table : ''
  const id = typeof body.id === 'string' ? body.id : ''
  if (!TABLES.includes(table)) {
    return res.status(400).json({ error: 'That record type cannot be edited' })
  }
  if (!['create', 'update', 'delete'].includes(action)) {
    return res.status(400).json({ error: 'Choose create, update, or delete' })
  }
  if ((action === 'update' || action === 'delete') && !UUID.test(id)) {
    return res.status(400).json({ error: 'That record id is not valid' })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) return backendUnavailable(res)

  if (action === 'delete') {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) return res.status(400).json({ error: error.message })
    return res.status(200).json({ ok: true })
  }

  const prepared = prepareRecord(table, body.values)
  if (!prepared || prepared.error || !prepared.values) {
    return res.status(400).json({ error: prepared?.error || 'That record could not be saved' })
  }

  const row = { ...prepared.values }
  if (table === 'signed_agreements' && action === 'create') {
    row.signature_data_url = 'Entered from the dashboard'
    row.signed_at = new Date().toISOString()
  }

  const query = action === 'create'
    ? supabase.from(table).insert(row).select('id').single()
    : supabase.from(table).update(row).eq('id', id).select('id').single()
  const { data, error } = await query
  if (error) {
    const duplicate = error.code === '23505'
    return res.status(400).json({ error: duplicate ? 'That email is already on the list.' : error.message })
  }
  return res.status(action === 'create' ? 201 : 200).json({ ok: true, id: data?.id })
}
