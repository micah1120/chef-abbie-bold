import { jsPDF } from "jspdf";

export async function downloadAgreementPdf(rec, terms) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const w = doc.internal.pageSize.getWidth() - 120;
  let y = 72;
  const write = (text, size, style = "normal", gap = 6) => {
    doc.setFont("times", style).setFontSize(size);
    doc.splitTextToSize(String(text ?? ""), w).forEach((line) => {
      if (y > 720) {
        doc.addPage();
        y = 72;
      }
      doc.text(line, 60, y);
      y += size + 4;
    });
    y += gap;
  };

  write("Chef Abbie", 12, "italic", 4);
  write(terms.title, 22, "bold", 8);
  write(terms.intro, 11, "normal", 14);
  write("Client & Event Details", 14, "bold", 4);
  const details = [
    ["Client", rec.client_name],
    ["Email", rec.email],
    ["Phone", rec.phone],
    ["Event date", rec.event_date],
    ["Guests", rec.guest_count],
    ["Location", rec.location],
    ["Notes", rec.notes],
  ].filter(([, v]) => v);
  details.forEach(([k, v]) => write(`${k}: ${v}`, 11, "normal", 0));
  y += 12;
  terms.sections.forEach((s) => {
    write(s.heading, 13, "bold", 2);
    write(s.body, 11, "normal", 8);
  });
  write("Client signature:", 14, "italic", 4);
  if (typeof rec.signature_data_url === "string" && rec.signature_data_url.startsWith("data:image/png")) {
    if (y > 640) {
      doc.addPage();
      y = 72;
    }
    doc.addImage(rec.signature_data_url, "PNG", 60, y, 220, 70);
    y += 82;
  }
  write(`Signed electronically on ${new Date(rec.signed_at).toLocaleString()}`, 10, "italic", 2);
  write("Chef: Abigail Serbins, Chef Abbie", 11, "normal", 2);
  write(`Agreement #${rec.id}`, 10, "italic", 0);
  doc.save(`chef-abbie-agreement-${rec.id.slice(0, 8)}.pdf`);
}

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function printAgreement(terms, rec) {
  const rows = [["Client", rec.client_name], ["Email", rec.email], ["Phone", rec.phone], ["Event date", rec.event_date], ["Guests", rec.guest_count], ["Location", rec.location], ["Notes", rec.notes]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<li><b>${k}:</b> ${esc(v)}</li>`).join("");
  const signature = typeof rec.signature_data_url === "string" && rec.signature_data_url.startsWith("data:image/png")
    ? `<img src="${rec.signature_data_url}" alt="Signature" style="height:72px;background:#fff" />`
    : `<p class="name">${esc(rec.signature_name)}</p>`;
  const win = window.open("", "_blank");
  win.document.write(`<!doctype html><html><head><title>${esc(terms.title)}</title>
<style>body{font-family:Georgia,serif;color:#1f3a5f;max-width:720px;margin:40px auto;padding:0 24px;line-height:1.6}
h1{font-size:28px;margin:4px 0 12px}h2{font-size:17px;margin:22px 0 4px}ul{padding-left:18px}.m{font-style:italic;color:#555}
.sig{margin-top:32px;border-top:1px solid #ccc;padding-top:16px}.sig p{margin:4px 0}.name{font-family:'Brush Script MT',cursive;font-size:28px}</style>
</head><body><p class="m">Chef Abbie</p><h1>${esc(terms.title)}</h1><p>${esc(terms.intro)}</p>
<h2>Client & Event Details</h2><ul>${rows}</ul>
${terms.sections.map((s) => `<h2>${esc(s.heading)}</h2><p>${esc(s.body)}</p>`).join("")}
<div class="sig"><p>Client signature:</p>${signature}
<p class="m">Signed electronically on ${esc(new Date(rec.signed_at).toLocaleString())}</p>
<p>Chef: Abigail Serbins, Chef Abbie</p><p class="m">Agreement #${esc(rec.id)}</p></div>
<script>window.onload=()=>{window.print()}</script></body></html>`);
  win.document.close();
}
