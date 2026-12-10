import { useEffect, useState } from "react";

import { IMAGES } from "@/lib/images";

const SRC = IMAGES.cutoutPortrait;
const MAX_W = 900;

let cache = null;

function buildCutout(img) {
  const scale = Math.min(1, MAX_W / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  const d = image.data;
  const seen = new Uint8Array(w * h);
  const stack = [];

  // background colour is whatever fills the four corners (white, or an off-white
  // gradient baked into the photo), matched with a tolerance for JPEG noise
  const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + w - 1) * 4];
  const br = corners.reduce((s, i) => s + d[i], 0) / 4;
  const bg = corners.reduce((s, i) => s + d[i + 1], 0) / 4;
  const bb = corners.reduce((s, i) => s + d[i + 2], 0) / 4;
  const isWhite = (p) =>
    Math.abs(d[p * 4] - br) < 26 && Math.abs(d[p * 4 + 1] - bg) < 26 && Math.abs(d[p * 4 + 2] - bb) < 26;
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (seen[p] || !isWhite(p)) return;
    seen[p] = 1;
    stack.push(p);
  };

  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }

  while (stack.length) {
    const p = stack.pop();
    d[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  // the photo's own backlight leaves a bright rim where it met the white wall:
  // keep the outermost subject pixels for colour, but tone their brightness down
  // so no white outline traces her silhouette
  const neighbours = (p) => [p - w, p + w, p - 1, p + 1];

  // trim two pixels of the mixed hair/wall fringe so no outline is left behind
  for (let pass = 0; pass < 2; pass++) {
    const trim = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (d[p * 4 + 3] > 0 && neighbours(p).some((n) => d[n * 4 + 3] === 0)) trim.push(p);
      }
    }
    trim.forEach((p) => {
      d[p * 4 + 3] = 0;
    });
  }

  const fill = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      const around = neighbours(p);
      if (d[p * 4 + 3] === 0 && around.some((n) => d[n * 4 + 3] > 0)) fill.push(p);
    }
  }

  // feather the edge with the subject's own colour instead of the wall's white
  fill.forEach((p) => {
    const around = neighbours(p).filter((n) => d[n * 4 + 3] > 0);
    if (!around.length) return;
    const i = p * 4;
    d[i] = around.reduce((s, n) => s + d[n * 4], 0) / around.length;
    d[i + 1] = around.reduce((s, n) => s + d[n * 4 + 1], 0) / around.length;
    d[i + 2] = around.reduce((s, n) => s + d[n * 4 + 2], 0) / around.length;
    d[i + 3] = 130;
  });

  // one softer ring beyond that, so the silhouette fades instead of stopping dead
  const halo = [];
  fill.forEach((p) => {
    neighbours(p).forEach((n) => {
      if (d[n * 4 + 3] === 0) halo.push(n);
    });
  });
  halo.forEach((p) => {
    if (d[p * 4 + 3] !== 0) return;
    const around = neighbours(p).filter((n) => d[n * 4 + 3] > 0);
    if (!around.length) return;
    const i = p * 4;
    d[i] = around.reduce((s, n) => s + d[n * 4], 0) / around.length;
    d[i + 1] = around.reduce((s, n) => s + d[n * 4 + 1], 0) / around.length;
    d[i + 2] = around.reduce((s, n) => s + d[n * 4 + 2], 0) / around.length;
    d[i + 3] = 55;
  });

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}

export default function CutoutPortrait({ className = "", style, alt = "Chef Abbie" }) {
  const [src, setSrc] = useState(cache && cache.src);
  const [blend, setBlend] = useState(false);

  useEffect(() => {
    if (cache) {
      setSrc(cache.src);
      setBlend(cache.blend);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const dataUrl = buildCutout(img);
        cache = { src: dataUrl, blend: false };
      } catch (e) {
        cache = { src: SRC, blend: true };
      }
      if (cancelled) return;
      setSrc(cache.src);
      setBlend(cache.blend);
    };
    img.onerror = () => {
      cache = { src: SRC, blend: true };
      if (cancelled) return;
      setSrc(cache.src);
      setBlend(cache.blend);
    };
    img.src = SRC;
    return () => {
      cancelled = true;
    };
  }, []);

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      className={`${className} ${blend ? "mix-blend-multiply" : ""} select-none pointer-events-none`}
    />
  );
}