import { useEffect, useRef } from "react";

function paintGuide(ctx, width, height) {
  ctx.strokeStyle = "#d5dbe3";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, height - 36);
  ctx.lineTo(width - 16, height - 36);
  ctx.stroke();
  ctx.strokeStyle = "#1f3a5f";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

export default function SignaturePad({ onChange }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const hasInk = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const width = canvas.parentElement?.clientWidth || 640;
    const height = 180;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    paintGuide(ctx, width, height);
  }, []);

  function point(event) {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function exportSignature() {
    const canvas = canvasRef.current;
    const copy = document.createElement("canvas");
    copy.width = canvas.width;
    copy.height = canvas.height;
    const ctx = copy.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, copy.width, copy.height);
    ctx.drawImage(canvas, 0, 0);
    onChange(copy.toDataURL("image/png"));
  }

  function start(event) {
    const canvas = canvasRef.current;
    canvas.setPointerCapture(event.pointerId);
    drawing.current = true;
    const ctx = canvas.getContext("2d");
    const { x, y } = point(event);
    ctx.fillStyle = "#1f3a5f";
    ctx.beginPath();
    ctx.arc(x, y, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y);
    hasInk.current = true;
  }

  function move(event) {
    if (!drawing.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = point(event);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function end() {
    if (!drawing.current) return;
    drawing.current = false;
    if (hasInk.current) exportSignature();
  }

  function clear() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    const rect = canvas.getBoundingClientRect();
    paintGuide(ctx, rect.width, rect.height);
    hasInk.current = false;
    drawing.current = false;
    onChange("");
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Draw your signature</p>
        <button type="button" onClick={clear} className="text-xs uppercase tracking-widest text-muted-foreground">
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Signature"
        className="w-full cursor-crosshair rounded-lg border border-border bg-white"
        style={{ touchAction: "none" }}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
    </div>
  );
}
