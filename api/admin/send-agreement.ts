import type { VercelRequest, VercelResponse } from '@vercel/node'

import { requireAdminUser } from '../lib/adminAuth.js'
import { backendUnavailable, requirePost } from '../lib/http.js'
import { notifyFormsInbox } from '../lib/notifyFormsInbox.js'
import { CHEF_FORMS_INBOX } from '../lib/siteEmail.js'
import { getSupabaseAdmin, isBackendConfigured } from '../lib/supabaseAdmin.js'
import { agreementInvite } from '../../src/lib/agreementInvite.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)
  const user = await requireAdminUser(req, res)
  if (!user) return

  const body = (req.body ?? {}) as Record<string, unknown>
  const id = typeof body.id === 'string' ? body.id : ''
  if (!UUID.test(id)) return res.status(400).json({ error: 'That booking id is not valid' })

  const supabase = getSupabaseAdmin()
  if (!supabase) return backendUnavailable(res)

  const { data, error } = await supabase
    .from('booking_requests')
    .select('id, name, first_name, last_name, email, phone, service, event_date, event_time, notes')
    .eq('id', id)
    .single()
  if (error || !data?.email) return res.status(404).json({ error: 'That booking could not be found' })

  const name = data.name || [data.first_name, data.last_name].filter(Boolean).join(' ')
  const invite = agreementInvite({
    id: data.id,
    service: data.service,
    name,
    email: data.email,
    phone: data.phone,
    eventDate: data.event_date,
    eventTime: data.event_time,
    notes: data.notes,
  })
  const mailed = await notifyFormsInbox({
    subject: invite.subject,
    text: invite.text,
    html: invite.html,
    to: [data.email],
    bcc: [CHEF_FORMS_INBOX],
    replyTo: CHEF_FORMS_INBOX,
  })
  if (!mailed.sent) return res.status(502).json({ error: mailed.error || 'The agreement email could not be sent.' })

  return res.status(200).json({ ok: true, emailed: true, email: data.email })
}
