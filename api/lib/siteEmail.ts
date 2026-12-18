/** Where contact, booking, subscriber, and agreement mail is delivered. */
export const CHEF_FORMS_INBOX =
  process.env.FORMS_INBOX_EMAIL?.trim() || 'chef@chefabbie.com'

export const RESEND_FROM =
  process.env.RESEND_FROM_EMAIL?.trim() ||
  'Chef Abbie <chef@chefabbie.com>'
