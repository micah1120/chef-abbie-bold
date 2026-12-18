export const MENU_STYLES = [
  { key: "grazing", title: "Passed canapés and grazing", short: "Grazing", rateUsd: 70 },
  { key: "family", title: "Family-style or buffet supper", short: "Family-style", rateUsd: 100 },
  { key: "plated", title: "Plated supper", short: "Plated", rateUsd: 135 },
];

const SERVICES = {
  private_chef: {
    title: "Private Chef",
    line: "In-home dinner",
    detail: "Menu, groceries for that menu, cooking, service, and kitchen cleanup. Alcohol, extra servers, and rentals are not included.",
    minimum: 2,
    balanceNote: "Balance is due 7 days before the dinner.",
  },
  catering: {
    title: "Catering",
    detail: "Menu and Chef's service. Alcohol, china, linens, and extra servers are billed only when listed on this work order.",
    minimum: 15,
    balanceNote: "Balance is due 10 days before the event, based on the final guest count.",
  },
  cooking_lesson: {
    title: "Cooking Lesson",
    line: "Hands-on cooking lesson",
    detail: "Lesson, recipes, and ingredients for the planned dishes.",
    minimum: 2,
    rateUsd: 150,
    balanceNote: "Balance is due on the day of the lesson.",
  },
  meal_planning: {
    title: "Weekly Meals",
    line: "Weekly meal portions",
    detail: "Groceries and reheating notes for the agreed menu.",
    minimum: 1,
    rateUsd: 22,
    balanceNote: "Later weeks are billed before the cook day.",
  },
  special_appearance: {
    title: "Special Appearance",
    line: "Appearance, demo, or guest-chef event",
    detail: "A cooking demonstration, tasting, talk, or guest-chef turn. The fee is confirmed in writing before the date is reserved.",
    minimum: 1,
    unpriced: true,
    depositNote: "The fee is not set on this page. No card is charged from this page.",
    balanceNote: "Payment timing is set when the fee is confirmed.",
  },
};

export function formatUsd(amount) {
  return `$${Number(amount || 0).toLocaleString("en-US")}`;
}

function privateChefRate(guests) {
  if (guests <= 2) return 200;
  if (guests <= 6) return 175;
  return 150;
}

function money(input, guests, minimum, rateUsd) {
  const billedGuests = Math.max(guests, minimum);
  const computedSubtotal = billedGuests * rateUsd;
  const storedSubtotal = Number(input.subtotal_usd);
  const subtotalUsd = storedSubtotal > 0 ? storedSubtotal : computedSubtotal;
  const storedDeposit = Number(input.deposit_usd);
  const depositUsd = storedSubtotal > 0 && storedDeposit >= 0 ? storedDeposit : Math.round(subtotalUsd / 2);
  return {
    guests,
    billedGuests,
    minimum,
    rateUsd: storedSubtotal > 0 ? Math.round(subtotalUsd / billedGuests) : rateUsd,
    subtotalUsd,
    depositUsd,
    balanceUsd: subtotalUsd - depositUsd,
  };
}

export function buildWorkOrder(input) {
  const service = SERVICES[input?.service];
  if (!service) return null;
  const guests = Number(input.guest_count);
  if (!Number.isInteger(guests) || guests < 1) return null;

  let rateUsd = service.rateUsd;
  let line = service.line;
  let menuStyle = "";
  let menuLabel = "";
  if (input.service === "catering") {
    const menu = MENU_STYLES.find((item) => item.key === input.menu_style);
    if (!menu) return null;
    rateUsd = menu.rateUsd;
    line = menu.title;
    menuStyle = menu.key;
    menuLabel = menu.short;
  } else if (input.service === "private_chef") {
    rateUsd = privateChefRate(Math.max(guests, service.minimum));
  }

  const priced = service.unpriced ? null : money(input, guests, service.minimum, rateUsd);

  return {
    id: input.id || "",
    service: input.service,
    serviceTitle: service.title,
    menuStyle,
    menuLabel,
    line,
    detail: service.detail,
    balanceNote: service.balanceNote,
    depositNote: service.depositNote || "A 50% deposit reserves the date. No card is charged from this page.",
    unpriced: Boolean(service.unpriced),
    clientName: String(input.client_name || input.signer_name || "").trim(),
    email: String(input.email || input.signer_email || "").trim(),
    phone: String(input.phone || "").trim(),
    eventDate: input.event_date || "",
    location: String(input.location || "").trim(),
    notes: String(input.notes || "").trim(),
    signatureName: String(input.signature_name || input.signer_name || "").trim(),
    signedAt: input.signed_at || "",
    ...(priced || {
      guests,
      billedGuests: guests,
      minimum: service.minimum,
      rateUsd: 0,
      subtotalUsd: 0,
      depositUsd: 0,
      balanceUsd: 0,
    }),
  };
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
}

export function workOrderText(order) {
  const lines = [
    "Chef Abbie work order",
    "",
    order.clientName,
    order.email,
    order.phone,
    order.eventDate ? `Date: ${order.eventDate}` : "",
    order.location ? `Location: ${order.location}` : "",
    "",
    order.serviceTitle,
    order.menuLabel ? `Menu: ${order.line}` : order.line,
    order.unpriced ? `Expected audience: ${order.guests}` : `${order.billedGuests} guests × ${formatUsd(order.rateUsd)}`,
    !order.unpriced && order.billedGuests > order.guests ? `Head count entered: ${order.guests}. Billed at the ${order.minimum}-guest minimum.` : "",
    order.detail,
    "",
    order.unpriced ? "" : `Subtotal: ${formatUsd(order.subtotalUsd)}`,
    order.unpriced ? "" : `Deposit due: ${formatUsd(order.depositUsd)}`,
    order.unpriced ? "" : `Balance due: ${formatUsd(order.balanceUsd)}`,
    order.depositNote,
    order.balanceNote,
    order.notes ? `Notes: ${order.notes}` : "",
    "",
    order.signatureName ? `Signed by ${order.signatureName}` : "",
    order.signedAt ? `Signed ${order.signedAt}` : "",
    order.id ? `Agreement #${order.id}` : "",
  ];
  return lines.filter((line) => line !== "").join("\n");
}

export function workOrderHtml(order) {
  const row = (label, value) => `<tr><td style="padding:4px 16px 4px 0;color:#5c6b7a">${esc(label)}</td><td style="padding:4px 0">${esc(value)}</td></tr>`;
  const clientRows = [
    ["Client", order.clientName],
    ["Email", order.email],
    ["Phone", order.phone],
    ["Date", order.eventDate],
    ["Location", order.location],
  ].filter(([, value]) => value).map(([label, value]) => row(label, value)).join("");
  const minimum = !order.unpriced && order.billedGuests > order.guests
    ? `<p style="margin:8px 0 0;color:#5c6b7a">Head count entered: ${order.guests}. Billed at the ${order.minimum}-guest minimum.</p>`
    : "";
  const charge = order.unpriced
    ? `<p style="margin:4px 0 0">Expected audience: ${order.guests}</p>`
    : `<p style="margin:4px 0 0">${order.billedGuests} guests × ${esc(formatUsd(order.rateUsd))}</p>
${minimum}
<table style="border-collapse:collapse;margin-top:18px">
${row("Subtotal", formatUsd(order.subtotalUsd))}
${row("Deposit due", formatUsd(order.depositUsd))}
${row("Balance due", formatUsd(order.balanceUsd))}
</table>`;
  return `<div style="font-family:Georgia,serif;color:#1f3a5f;line-height:1.5">
<p style="letter-spacing:.14em;text-transform:uppercase;font-size:12px">Chef Abbie</p>
<h1 style="font-size:28px;margin:4px 0 16px">Work order</h1>
<table style="border-collapse:collapse">${clientRows}</table>
<h2 style="font-size:18px;margin:22px 0 4px">${esc(order.serviceTitle)}</h2>
<p style="margin:0">${esc(order.line)}</p>
${charge}
<p style="margin:8px 0 0;color:#5c6b7a">${esc(order.detail)}</p>
<p style="margin:14px 0 0">${esc(order.depositNote)}</p>
<p style="margin:4px 0 0">${esc(order.balanceNote)}</p>
${order.notes ? `<p style="margin:14px 0 0"><strong>Notes.</strong> ${esc(order.notes)}</p>` : ""}
${order.signatureName ? `<p style="margin:18px 0 0">Signed by ${esc(order.signatureName)}</p>` : ""}
${order.id ? `<p style="margin:4px 0 0;color:#5c6b7a">Agreement #${esc(order.id)}</p>` : ""}
</div>`;
}
