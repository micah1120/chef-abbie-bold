import { CHEF_FORMS_INBOX, RESEND_FROM } from './siteEmail.js'

type NotifyInput = {
  subject: string
  text: string
  html?: string
  replyTo?: string
  to?: string[]
  bcc?: string[]
  attachments?: { filename: string; content: string }[]
}

/** Sends to chef@chefabbie.com when RESEND_API_KEY is set. Never throws. */
export async function notifyFormsInbox(
  input: NotifyInput,
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
    if (!apiKey) {
    console.info('notifyFormsInbox skipped (no RESEND_API_KEY):', input.subject)
    return { sent: false, error: 'Email is not configured.' }
  }

  const recipients = [...new Set((input.to?.length ? input.to : [CHEF_FORMS_INBOX]).map((email) => email.trim()).filter(Boolean))]
  const hidden = [...new Set((input.bcc || []).map((email) => email.trim()).filter((email) => email && !recipients.includes(email)))]

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: recipients,
        bcc: hidden.length ? hidden : undefined,
        reply_to: input.replyTo,
        subject: input.subject,
        text: input.text,
        html: input.html,
        attachments: input.attachments,
      }),
    })

    if (!response.ok) {
      const body = await response.text()
      console.error('notifyFormsInbox failed', response.status, body.slice(0, 200))
      let message = 'The agreement email could not be sent.'
      try {
        const parsed = JSON.parse(body) as { message?: unknown }
        if (typeof parsed.message === 'string' && parsed.message.trim()) message = parsed.message
      } catch {
        if (body.trim()) message = body.trim().slice(0, 180)
      }
      return { sent: false, error: message }
    }

    return { sent: true }
  } catch (error) {
    console.error('notifyFormsInbox error', error)
    const message = error instanceof Error && error.message ? error.message : 'The agreement email could not be sent.'
    return { sent: false, error: message }
  }
}
