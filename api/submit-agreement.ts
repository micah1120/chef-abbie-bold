import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertSignedAgreement } from './lib/appDb.js'
import { backendUnavailable, requirePost } from './lib/http.js'
import { notifyFormsInbox } from './lib/notifyFormsInbox.js'
import { CHEF_FORMS_INBOX } from './lib/siteEmail.js'
import { isBackendConfigured } from './lib/supabaseAdmin.js'
import { buildWorkOrder, workOrderHtml, workOrderText } from '../src/lib/workOrder.js'

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return
  if (!isBackendConfigured()) return backendUnavailable(res)

  const body = (req.body ?? {}) as Record<string, unknown>
  const signerName = text(body.client_name) || text(body.signer_name)
  const email = text(body.email)
  const signatureImage = text(body.signature_data_url)
  const service = text(body.service)
  if (!signerName || !email || !signatureImage.startsWith('data:image/png;base64,')) {
    return res.status(400).json({ error: 'Name, email, and a drawn signature are required' })
  }
  if (signatureImage.length > 1_500_000) {
    return res.status(400).json({ error: 'The signature image is too large' })
  }

  const guestCount = Number(body.guest_count)
  const signedAt = new Date().toISOString()
  const workOrder = buildWorkOrder({
    service,
    menu_style: text(body.menu_style),
    guest_count: guestCount,
    client_name: signerName,
    email,
    phone: text(body.phone),
    event_date: text(body.event_date),
    location: text(body.location),
    notes: text(body.notes),
    signature_name: signerName,
    signed_at: signedAt,
  })
  if (!workOrder) {
    return res.status(400).json({ error: 'Choose a service, a guest count, and a catering menu when that service is selected' })
  }

  const stored = await insertSignedAgreement({
    service,
    menu_style: workOrder.menuStyle || undefined,
    signer_name: signerName,
    signer_email: email,
    phone: text(body.phone) || undefined,
    event_date: text(body.event_date) || undefined,
    guest_count: guestCount,
    location: text(body.location) || undefined,
    notes: text(body.notes) || undefined,
    subtotal_usd: workOrder.subtotalUsd,
    deposit_usd: workOrder.depositUsd,
    signature_data_url: signatureImage,
    signed_at: signedAt,
  })
  if (!stored.stored || !stored.id) return res.status(500).json({ error: 'Could not save agreement' })

  const saved = { ...workOrder, id: stored.id }
  const mailed = await notifyFormsInbox({
    subject: `Work order: ${workOrder.serviceTitle} for ${signerName}`,
    replyTo: email,
    to: [email, CHEF_FORMS_INBOX],
    text: `${workOrderText(saved)}\n\nThe drawn signature is attached.`,
    html: workOrderHtml(saved),
    attachments: [{
      filename: 'signature.png',
      content: signatureImage.slice(signatureImage.indexOf(',') + 1),
    }],
  })

  return res.status(201).json({
    ok: true,
    id: stored.id,
    emailed: mailed.sent,
    signed_at: signedAt,
    workOrder: saved,
  })
}
