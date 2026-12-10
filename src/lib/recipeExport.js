import { jsPDF } from "jspdf";

/** Flat recipe for export, or a v2 food plate with nested `recipe`. */
export function normalizeExportRecipe(source) {
  if (!source) return null;
  if (source.recipe) {
    return {
      slug: source.slug,
      title: source.title,
      image: source.image,
      category: source.categories?.join(" · ") ?? "Food",
      time: source.recipe.time,
      serves: source.recipe.serves,
      intro: source.recipe.intro,
      ingredients: source.recipe.ingredients,
      steps: source.recipe.steps,
      notes: source.recipe.notes,
    };
  }
  return source;
}

export const recipeUrl = (r, { path = "/recipes" } = {}) => {
  const normalized = normalizeExportRecipe(r) ?? r;
  return `${window.location.origin}${path}?recipe=${encodeURIComponent(normalized.slug)}`;
};

const meta = (r) => `${r.category} · ${r.time} · Serves ${r.serves}`;

export function downloadRecipePdf(source, { path = "/recipes" } = {}) {
  const r = normalizeExportRecipe(source);
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const w = doc.internal.pageSize.getWidth() - 120;
  let y = 72;
  const write = (text, size, style = "normal", gap = 6) => {
    doc.setFont("times", style).setFontSize(size);
    doc.splitTextToSize(text, w).forEach((line) => {
      if (y > 720) { doc.addPage(); y = 72; }
      doc.text(line, 60, y);
      y += size + 4;
    });
    y += gap;
  };
  write(r.title, 26, "bold", 4);
  write(meta(r), 11, "italic", 10);
  write(r.intro, 12, "normal", 16);
  write("Ingredients", 16, "bold", 2);
  r.ingredients.forEach((i) => write(`•  ${i}`, 12, "normal", 0));
  y += 16;
  write("Method", 16, "bold", 2);
  r.steps.forEach((s, i) => write(`${i + 1}.  ${s}`, 12, "normal", 4));
  if (r.notes) {
    y += 10;
    write("Chef's Notes", 16, "bold", 2);
    write(r.notes, 12, "normal", 4);
  }
  y += 10;
  write(`Chef Abbie · ${recipeUrl(r, { path })}`, 10, "italic");
  doc.save(`${r.slug}.pdf`);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function printRecipe(source, { path = "/recipes" } = {}) {
  const r = normalizeExportRecipe(source);
  const notes = r.notes
    ? `<h2>Chef's Notes</h2><p>${esc(r.notes)}</p>`
    : "";
  const win = window.open("", "_blank");
  win.document.write(`<!doctype html><html><head><title>${esc(r.title)}</title>
<style>body{font-family:Georgia,serif;color:#1f3a5f;max-width:720px;margin:40px auto;padding:0 24px;line-height:1.6}
img{width:100%;max-height:340px;object-fit:cover;border-radius:6px}h1{font-size:32px;margin:24px 0 4px}
.m{font-style:italic;color:#555}h2{border-bottom:1px solid #ddd;padding-bottom:4px;margin-top:28px}li{margin-bottom:6px}</style>
</head><body><img src="${esc(r.image)}" alt="" /><h1>${esc(r.title)}</h1><p class="m">${esc(meta(r))}</p><p>${esc(r.intro)}</p>
<h2>Ingredients</h2><ul>${r.ingredients.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
<h2>Method</h2><ol>${r.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
${notes}
<p class="m">Chef Abbie · ${esc(recipeUrl(r, { path }))}</p>
<script>window.onload=()=>{window.print()}<\/script></body></html>`);
  win.document.close();
}