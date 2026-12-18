const SITE = "https://chefabbie.com";
const SERVICES = ["private_chef", "catering", "cooking_lesson", "meal_planning", "special_appearance"];

export function packInquiryNotes(location, notes) {
  const city = String(location ?? "").trim();
  const body = String(notes ?? "").trim();
  return [city ? `City: ${city}` : "", body].filter(Boolean).join("\n");
}

export function unpackInquiryNotes(notes) {
  const match = String(notes ?? "").match(/^City: ([^\n]*)\n?([\s\S]*)$/);
  if (!match) return { location: "", notes: String(notes ?? "").trim() };
  return { location: match[1].trim(), notes: match[2].trim() };
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
}

export function agreementLink(booking) {
  if (booking?.id) return `${SITE}/service-agreement?booking=${encodeURIComponent(booking.id)}`;
  const params = new URLSearchParams();
  if (SERVICES.includes(booking.service)) params.set("service", booking.service);
  if (booking.name) params.set("name", booking.name);
  if (booking.email) params.set("email", booking.email);
  if (booking.phone) params.set("phone", booking.phone);
  if (booking.eventDate) params.set("date", String(booking.eventDate).slice(0, 10));
  if (booking.notes) params.set("notes", String(booking.notes).slice(0, 500));
  const query = params.toString();
  return query ? `${SITE}/service-agreement?${query}` : `${SITE}/service-agreement`;
}

export function inquiryForm(inquiry) {
  const service = SERVICES.includes(inquiry?.service) ? inquiry.service : "";
  const guests = Number(inquiry?.guest_count);
  return {
    service,
    client_name: inquiry?.name || "",
    email: inquiry?.email || "",
    phone: inquiry?.phone || "",
    event_date: inquiry?.event_date ? String(inquiry.event_date).slice(0, 10) : "",
    event_time: inquiry?.event_time ? String(inquiry.event_time).slice(0, 5) : "",
    guest_count: Number.isInteger(guests) && guests > 0 ? String(guests) : "",
    location: inquiry?.location || "",
    notes: inquiry?.notes || "",
    booking_id: inquiry?.id || "",
  };
}

export function agreementInvite(booking) {
  const name = booking.name || "there";
  const link = agreementLink(booking);
  const text = [`Hello ${name},`, "", "Here is the link to review and sign your Chef Abbie service agreement:", "", link].join("\n");
  const html = `<div style="font-family:Georgia,serif;color:#1f3a5f;line-height:1.55">
<p>Hello ${esc(name)},</p>
<p>Here is the link to review and sign your Chef Abbie service agreement:</p>
<p><a href="${esc(link)}">Review and sign the agreement</a></p>
</div>`;

  return {
    subject: "Your Chef Abbie service agreement",
    text,
    html,
    link,
  };
}
