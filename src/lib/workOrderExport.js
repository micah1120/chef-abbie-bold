import { jsPDF } from "jspdf";
import { formatUsd } from "@/lib/workOrder";

function writeLines(doc, lines) {
  const width = doc.internal.pageSize.getWidth() - 120;
  let y = 72;
  const write = (text, size, style = "normal", gap = 6) => {
    doc.setFont("times", style).setFontSize(size);
    doc.splitTextToSize(String(text ?? ""), width).forEach((line) => {
      if (y > 720) {
        doc.addPage();
        y = 72;
      }
      doc.text(line, 60, y);
      y += size + 4;
    });
    y += gap;
  };
  lines.forEach((line) => write(line.text, line.size, line.style, line.gap));
  return y;
}

function orderLines(order) {
  const minimum = order.billedGuests > order.guests
    ? `Head count entered: ${order.guests}. Billed at the ${order.minimum}-guest minimum.`
    : "";
  return [
    { text: "Chef Abbie", size: 12, style: "italic", gap: 4 },
    { text: "Work Order", size: 22, style: "bold", gap: 10 },
    { text: "Client", size: 14, style: "bold", gap: 4 },
    { text: order.clientName, size: 12, style: "normal", gap: 0 },
    { text: order.email, size: 11, style: "normal", gap: 0 },
    order.phone ? { text: order.phone, size: 11, style: "normal", gap: 0 } : null,
    order.eventDate ? { text: `Date: ${order.eventDate}`, size: 11, style: "normal", gap: 0 } : null,
    order.location ? { text: `Location: ${order.location}`, size: 11, style: "normal", gap: 8 } : { text: "", size: 11, gap: 8 },
    { text: order.serviceTitle, size: 14, style: "bold", gap: 2 },
    { text: order.line, size: 12, style: "normal", gap: 2 },
    order.unpriced
      ? { text: `Expected audience: ${order.guests}`, size: 12, style: "normal", gap: 2 }
      : { text: `${order.billedGuests} guests × ${formatUsd(order.rateUsd)}`, size: 12, style: "normal", gap: 2 },
    !order.unpriced && minimum ? { text: minimum, size: 11, style: "italic", gap: 4 } : null,
    { text: order.detail, size: 11, style: "normal", gap: 10 },
    order.unpriced ? null : { text: `Subtotal: ${formatUsd(order.subtotalUsd)}`, size: 12, style: "normal", gap: 2 },
    order.unpriced ? null : { text: `Deposit due: ${formatUsd(order.depositUsd)}`, size: 12, style: "bold", gap: 2 },
    order.unpriced ? null : { text: `Balance due: ${formatUsd(order.balanceUsd)}`, size: 12, style: "bold", gap: 6 },
    { text: order.depositNote, size: 11, style: "italic", gap: 2 },
    { text: order.balanceNote, size: 11, style: "italic", gap: 8 },
    order.notes ? { text: `Notes: ${order.notes}`, size: 11, style: "normal", gap: 8 } : null,
    order.signatureName ? { text: `Signed by ${order.signatureName}`, size: 14, style: "italic", gap: 2 } : null,
    order.signedAt ? { text: `Signed electronically on ${new Date(order.signedAt).toLocaleString()}`, size: 10, style: "italic", gap: 2 } : null,
    order.id ? { text: `Agreement #${order.id}`, size: 10, style: "italic", gap: 0 } : null,
  ].filter(Boolean);
}

function signatureSrc(value) {
  return typeof value === "string" && value.startsWith("data:image/png;base64,") ? value : "";
}

export function downloadWorkOrderPdf(order) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  let y = writeLines(doc, orderLines(order));
  const signature = signatureSrc(order.signatureDataUrl);
  if (signature) {
    if (y > 640) {
      doc.addPage();
      y = 72;
    }
    doc.addImage(signature, "PNG", 60, y, 220, 70);
  }
  const stamp = String(order.id || "draft").slice(0, 8);
  doc.save(`chef-abbie-work-order-${stamp}.pdf`);
}

const esc = (value) => String(value ?? "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));

export function printWorkOrder(order) {
  const signature = signatureSrc(order.signatureDataUrl)
    ? `<p>Signature</p><img src="${order.signatureDataUrl}" alt="Signature" style="height:72px;background:#fff" />`
    : "";
  const win = window.open("", "_blank");
  if (!win) return;
  const minimum = order.billedGuests > order.guests
    ? `<p class="m">Head count entered: ${order.guests}. Billed at the ${order.minimum}-guest minimum.</p>`
    : "";
  win.document.write(`<!doctype html><html><head><title>Chef Abbie work order</title>
<style>body{font-family:Georgia,serif;color:#1f3a5f;max-width:720px;margin:40px auto;padding:0 24px;line-height:1.6}
h1{font-size:28px;margin:4px 0 12px}h2{font-size:18px;margin:22px 0 4px}.m{font-style:italic;color:#555}
table{border-collapse:collapse;margin-top:12px}td{padding:3px 18px 3px 0}</style></head><body>
<p class="m">Chef Abbie</p><h1>Work order</h1>
<p><b>${esc(order.clientName)}</b><br>${esc(order.email)}${order.phone ? `<br>${esc(order.phone)}` : ""}
${order.eventDate ? `<br>Date: ${esc(order.eventDate)}` : ""}${order.location ? `<br>${esc(order.location)}` : ""}</p>
<h2>${esc(order.serviceTitle)}</h2>
<p>${esc(order.line)}<br>${order.unpriced ? `Expected audience: ${order.guests}` : `${order.billedGuests} guests × ${esc(formatUsd(order.rateUsd))}`}</p>
${order.unpriced ? "" : minimum}
<p class="m">${esc(order.detail)}</p>
${order.unpriced ? "" : `<table><tr><td>Subtotal</td><td>${esc(formatUsd(order.subtotalUsd))}</td></tr>
<tr><td>Deposit due</td><td>${esc(formatUsd(order.depositUsd))}</td></tr>
<tr><td>Balance due</td><td>${esc(formatUsd(order.balanceUsd))}</td></tr></table>`}
<p>${esc(order.depositNote)}</p><p>${esc(order.balanceNote)}</p>
${order.notes ? `<p><b>Notes.</b> ${esc(order.notes)}</p>` : ""}
${order.signatureName ? `<p class="m">Signed by ${esc(order.signatureName)}</p>` : ""}
${signature}
${order.id ? `<p class="m">Agreement #${esc(order.id)}</p>` : ""}
<script>window.onload=()=>{window.print()}</script></body></html>`);
  win.document.close();
}
