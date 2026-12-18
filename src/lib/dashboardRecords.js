const EMAIL = /\S+@\S+\.\S+/
const SERVICE_OPTIONS = ["private_chef", "catering", "cooking_lesson", "meal_planning", "special_appearance"]
const BOOKING_SERVICES = ["private_chef", "catering", "cooking_lesson", "meal_planning"]
const BOOKING_STATUS = ["new", "confirmed", "completed", "cancelled"]
const DEPOSIT_STATUS = ["awaiting_terminal", "paid", "waived"]

function text(value) {
  const trimmed = String(value ?? "").trim()
  return trimmed || null
}

function wholeNumber(value) {
  if (value === "" || value == null) return null
  const number = Number(value)
  if (!Number.isInteger(number) || number < 0) return undefined
  return number
}

function emailOrError(value, label = "email") {
  const address = text(value)
  if (!address || !EMAIL.test(address)) return { error: `Enter a valid ${label}.` }
  return { value: address }
}

function inquiryFields({ guestLabel, cityLabel, notesLabel }) {
  return [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone" },
    { name: "event_date", label: "Date", type: "date" },
    { name: "event_time", label: "Time", type: "time" },
    { name: "guest_count", label: guestLabel, type: "number" },
    { name: "location", label: cityLabel },
    { name: "status", label: "Status", type: "select", options: BOOKING_STATUS },
    { name: "notes", label: notesLabel, type: "textarea" },
  ]
}

export const RECORD_FORMS = {
  booking_requests: {
    title: "Booking",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone" },
      { name: "service", label: "Service", type: "select", options: BOOKING_SERVICES },
      { name: "event_date", label: "Date", type: "date" },
      { name: "event_time", label: "Time", type: "time" },
      { name: "guest_count", label: "Guests", type: "number" },
      { name: "location", label: "City" },
      { name: "status", label: "Status", type: "select", options: BOOKING_STATUS },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
  },
  appearance: {
    title: "Appearance",
    fields: inquiryFields({ guestLabel: "Audience", cityLabel: "City or venue", notesLabel: "Appearance notes" }),
  },
  private_chef: {
    title: "Private chef dinner",
    fields: inquiryFields({ guestLabel: "Guests at the table", cityLabel: "Home city", notesLabel: "Menu notes" }),
  },
  catering: {
    title: "Catering event",
    fields: inquiryFields({ guestLabel: "Head count", cityLabel: "Event city", notesLabel: "Event notes" }),
  },
  contact_submissions: {
    title: "Contact note",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone" },
      { name: "services", label: "Services" },
      { name: "event_date", label: "Date", type: "date" },
      { name: "guest_count", label: "Guests", type: "number" },
      { name: "location", label: "Location" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  newsletter_signups: {
    title: "Subscriber",
    fields: [{ name: "email", label: "Email", type: "email", required: true }],
  },
  signed_agreements: {
    title: "Agreement",
    fields: [
      { name: "signer_name", label: "Name", required: true },
      { name: "signer_email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone" },
      { name: "service", label: "Service", type: "select", options: SERVICE_OPTIONS },
      { name: "event_date", label: "Date", type: "date" },
      { name: "guest_count", label: "Guests", type: "number" },
      { name: "location", label: "Location" },
      { name: "service_subtotal_usd", label: "Subtotal", type: "number" },
      { name: "deposit_usd", label: "Deposit", type: "number" },
      { name: "deposit_status", label: "Deposit status", type: "select", options: DEPOSIT_STATUS },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
  },
}

export function prepareRecord(table, input) {
  const values = input || {}
  if (table === "booking_requests") {
    const email = emailOrError(values.email)
    if (email.error) return email
    const name = text(values.name)
    if (!name) return { error: "Enter a name." }
    const status = text(values.status) || "new"
    if (!BOOKING_STATUS.includes(status)) return { error: "Choose a booking status." }
    const time = text(values.event_time)
    if (time && !/^\d{2}:\d{2}/.test(time)) return { error: "Enter a valid time." }
    const parts = name.split(/\s+/)
    const guests = wholeNumber(values.guest_count)
    if (guests === undefined) return { error: "Guest count must be a whole number." }
    const city = text(values.location)
    const note = text(values.notes)
    return {
      values: {
        name,
        email: email.value,
        phone: text(values.phone),
        service: text(values.service),
        event_date: text(values.event_date),
        event_time: time ? `${time.slice(0, 5)}:00` : null,
        party_size: guests ? String(guests) : null,
        notes: [city ? `City: ${city}` : "", note].filter(Boolean).join("\n") || null,
        status,
        first_name: parts[0],
        last_name: parts.slice(1).join(" ") || "—",
      },
    }
  }

  if (table === "contact_submissions") {
    const email = emailOrError(values.email)
    if (email.error) return email
    const name = text(values.name)
    const message = text(values.message)
    if (!name) return { error: "Enter a name." }
    if (!message) return { error: "Enter a message." }
    const guests = wholeNumber(values.guest_count)
    if (guests === undefined) return { error: "Guest count must be a whole number." }
    return {
      values: {
        name,
        email: email.value,
        phone: text(values.phone),
        services: text(values.services),
        event_date: text(values.event_date),
        guest_count: guests,
        location: text(values.location),
        message,
      },
    }
  }

  if (table === "newsletter_signups") {
    const email = emailOrError(values.email)
    if (email.error) return email
    return { values: { email: email.value } }
  }

  if (table === "signed_agreements") {
    const email = emailOrError(values.signer_email)
    if (email.error) return email
    const name = text(values.signer_name)
    if (!name) return { error: "Enter a name." }
    const guests = wholeNumber(values.guest_count)
    const subtotal = wholeNumber(values.service_subtotal_usd)
    const deposit = wholeNumber(values.deposit_usd)
    if (guests === undefined || subtotal === undefined || deposit === undefined) {
      return { error: "Guests, subtotal, and deposit must be whole numbers." }
    }
    const depositStatus = text(values.deposit_status) || "awaiting_terminal"
    if (!DEPOSIT_STATUS.includes(depositStatus)) return { error: "Choose a deposit status." }
    return {
      values: {
        signer_name: name,
        signer_email: email.value,
        phone: text(values.phone),
        service: text(values.service),
        event_date: text(values.event_date),
        guest_count: guests,
        location: text(values.location),
        notes: text(values.notes),
        service_subtotal_usd: subtotal ?? 0,
        deposit_usd: deposit ?? 0,
        deposit_status: depositStatus,
        ...(text(values.tier) ? { tier: text(values.tier) } : {}),
      },
    }
  }

  return { error: "That record type cannot be edited." }
}

function dateInput(value) {
  if (!value) return ""
  return String(value).slice(0, 10)
}

export function signedAgreementFor(booking, agreements = []) {
  if (!booking) return null
  const linked = agreements.find((item) => item.booking_request_id && item.booking_request_id === booking.id)
  if (linked) return linked
  const email = String(booking.email || "").trim().toLowerCase()
  if (!email) return null
  return agreements.find((item) => String(item.signer_email || "").trim().toLowerCase() === email) || null
}

export function formValues(table, row = {}) {
  if (table === "booking_requests") {
    return {
      name: row.name || [row.first_name, row.last_name].filter(Boolean).join(" "),
      email: row.email || "",
      phone: row.phone || "",
      service: row.service || "",
      event_date: dateInput(row.event_date),
      event_time: row.event_time ? String(row.event_time).slice(0, 5) : "",
      guest_count: row.guest_count ?? (/^\d+$/.test(String(row.party_size || "")) ? String(row.party_size) : ""),
      location: String(row.notes || "").match(/^City: ([^\n]*)/)?.[1]?.trim() || row.location || "",
      status: row.status || "new",
      notes: String(row.notes || "").replace(/^City: [^\n]*\n?/, ""),
    }
  }
  if (table === "contact_submissions") {
    return {
      name: row.name || "",
      email: row.email || "",
      phone: row.phone || "",
      services: row.services || "",
      event_date: dateInput(row.event_date),
      guest_count: row.guest_count ?? "",
      location: row.location || "",
      message: row.message || "",
    }
  }
  if (table === "newsletter_signups") return { email: row.email || "" }
  return {
    signer_name: row.signer_name || "",
    signer_email: row.signer_email || "",
    phone: row.phone || "",
    service: row.service || "",
    event_date: dateInput(row.event_date),
    guest_count: row.guest_count ?? "",
    location: row.location || "",
    service_subtotal_usd: row.service_subtotal_usd ?? 0,
    deposit_usd: row.deposit_usd ?? 0,
    deposit_status: row.deposit_status || "awaiting_terminal",
    notes: row.notes || "",
  }
}

function errorText(error, fallback) {
  if (typeof error === "string" && error.trim()) return error
  if (typeof error?.message === "string" && error.message.trim() && error.message !== "[object Object]") return error.message
  return fallback
}

export async function sendServiceAgreement(session, id) {
  const response = await fetch("/api/admin/send-agreement", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${session?.access_token || ""}`,
    },
    body: JSON.stringify({ id }),
  })
  const type = response.headers.get("content-type") || ""
  const data = type.includes("application/json") ? await response.json().catch(() => null) : null
  if (!response.ok || !data?.ok) {
    throw new Error(errorText(data?.error, "The agreement email could not be sent."))
  }
  return data
}

export async function writeDashboardRecord(session, { action, table, id, values }) {
  const response = await fetch("/api/admin/records", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${session?.access_token || ""}`,
    },
    body: JSON.stringify({ action, table, id, values }),
  })
  const type = response.headers.get("content-type") || ""
  const data = type.includes("application/json") ? await response.json().catch(() => null) : null
  if (!response.ok || !data?.ok) {
    throw new Error(data?.error || "This change was not saved.")
  }
  return data
}
