import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertNewsletterSignup } from './lib/appDb.js'
import { backendUnavailable, requirePost } from './lib/http.js'
import { notifyFormsInbox } from './lib/notifyFormsInbox.js'
import { isBackendConfigured } from './lib/supabaseAdmin.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)

  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email' })
  }

  const result = await insertNewsletterSignup(email)
  if (!result.stored) return res.status(500).json({ error: 'Could not save signup' })

  let emailed = false
  if (!result.duplicate) {
    const mailed = await notifyFormsInbox({
      subject: `New subscriber: ${email}`,
      replyTo: email,
      text: `New email subscriber:\n\n${email}`,
    })
    emailed = mailed.sent
  }

  return res.status(201).json({ ok: true, duplicate: result.duplicate, emailed })
}
