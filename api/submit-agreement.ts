import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertSignedAgreement } from './lib/appDb.js'
import { backendUnavailable, requirePost } from './lib/http.js'
import { notifyFormsInbox } from './lib/notifyFormsInbox.js'
import { CHEF_FORMS_INBOX } from './lib/siteEmail.js'
import { isBackendConfigured } from './lib/supabaseAdmin.js'
import { getTerms } from '../src/lib/agreementTerms.js'
import { buildWorkOrder, workOrderHtml, workOrderText } from '../src/lib/workOrder.js'

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function esc(value: string) {
  return value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char] || char))
}

function signedCopy(service: string, orderText: string, orderHtml: string) {
  const terms = getTerms(service)
  if (!terms) return { text: orderText, html: orderHtml }
  const text = [
    orderText,
    '',
    terms.title,
    terms.intro,
    ...terms.sections.flatMap((section: { heading: string; body: string }) => [section.heading, section.body, '']),
  ].join('\n')
  const html = `${orderHtml}
<h1 style="font-family:Georgia,serif;font-size:22px;color:#1f3a5f">${esc(terms.title)}</h1>
<p style="font-family:Georgia,serif;color:#1f3a5f">${esc(terms.intro)}</p>
${terms.sections.map((section: { heading: string; body: string }) => `<h2 style="font-family:Georgia,serif;font-size:16px;color:#1f3a5f">${esc(section.heading)}</h2><p style="font-family:Georgia,serif;color:#1f3a5f">${esc(section.body)}</p>`).join('')}`
  return { text, html }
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

  const bookingId = text(body.booking_id)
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
    booking_request_id: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(bookingId) ? bookingId : undefined,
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
  const copy = signedCopy(service, `${workOrderText(saved)}\n\nThe drawn signature is attached.`, workOrderHtml(saved))
  const attachment = {
    filename: 'signature.png',
    content: signatureImage.slice(signatureImage.indexOf(',') + 1),
  }
  const clientMail = await notifyFormsInbox({
    subject: `Signed agreement: ${workOrder.serviceTitle} for ${signerName}`,
    replyTo: CHEF_FORMS_INBOX,
    to: [email],
    text: copy.text,
    html: copy.html,
    attachments: [attachment],
  })
  const sameInbox = email.toLowerCase() === CHEF_FORMS_INBOX.toLowerCase()
  const chefMail = sameInbox
    ? clientMail
    : await notifyFormsInbox({
      subject: `Signed agreement: ${workOrder.serviceTitle} for ${signerName}`,
      replyTo: email,
      to: [CHEF_FORMS_INBOX],
      text: copy.text,
      html: copy.html,
      attachments: [attachment],
    })

  return res.status(201).json({
    ok: true,
    id: stored.id,
    emailed: clientMail.sent && chefMail.sent,
    signed_at: signedAt,
    workOrder: saved,
  })
}
