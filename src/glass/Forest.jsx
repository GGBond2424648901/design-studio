import React, { useEffect, useRef } from "react";
import { useGlassScene } from "./liquidui/react/hooks";

// Paint the static layers once per size. The lake reflects the same ridgeline.
// Reusing a deterministic seed keeps the shoreline still during replay.
function landscape(w, h) {
  const sheet = () => {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    return el;
  };
  const canvas = sheet(),
    c = canvas.getContext("2d"),
    horizon = Math.floor(0.617 * h);
  let seed = 39481;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const moon = w * (w < h ? 0.51 : 0.36),
    my = h * (w < h ? 0.21 : 0.28),
    r = Math.min(w * 0.094, h * 0.106);
  function gradient(y, end, colors) {
    const fill = c.createLinearGradient(0, y, 0, end);
    colors.forEach((color, i) =>
      fill.addColorStop(i / (colors.length - 1), color),
    );
    c.fillStyle = fill;
    c.fillRect(0, y, w, end - y);
  }
  function glow(ctx, x, y, size, color) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, size);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  }
  function dot(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  gradient(0, horizon, ["#090f2c", "#252a66", "#545ca2", "#b68abe", "#ffb391"]);
  glow(c, moon, my, r * 4.4, "#ffe5c966");
  for (let i = 0; i < 640; i++)
    dot(
      c,
      random() * w,
      random() ** 1.4 * h * 0.43,
      random() ** 3 * 1.45 + 0.16,
      "rgba(248,247,255," + (random() * 0.8 + 0.12) + ")",
    );
  glow(c, moon, my, r * 1.72, "#ffdfbaad");
  dot(c, moon, my, r, "#fff6d7");
  c.save();
  c.clip();
  for (let i = 0; i < 95; i++)
    dot(
      c,
      moon + (random() - 0.5) * r * 2,
      my + (random() - 0.5) * r * 2,
      random() * r * 0.2,
      "#eb975c0c",
    );
  c.restore();
  for (let i = 0; i < 25; i++) {
    const x = random() * w,
      y = h * (0.31 + 0.145 * random());
    c.fillStyle = "#f4bcdf1c";
    c.beginPath();
    c.ellipse(
      x,
      y,
      w * (0.04 + random() * 0.12),
      h * 0.003 * random() + 0.8,
      -0.04,
      0,
      7,
    );
    c.fill();
  }
  // Layered alpine silhouettes with irregular tips and a central gap.
  function pine(ctx, x, y, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(
      x - height * 0.012,
      y - height * 0.9,
      height * 0.023,
      height * 0.91,
    );
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    for (const side of [1, -1]) {
      for (let i = 0; i < 11; i++) {
        const k = side > 0 ? i : 10 - i,
          off = 0.1 + k * 0.075;
        const width = height * (0.016 + 0.137 * off) * (0.67 + 0.48 * random());
        const yy = y - height * (1 - off);
        ctx.lineTo(
          x + side * width * 0.4,
          yy - height * (side > 0 ? 0.084 : 0),
        );
        ctx.lineTo(x + side * width, yy + height * random() * 0.03);
        ctx.lineTo(
          x + side * width * 0.62,
          yy - height * (side > 0 ? 0 : 0.084),
        );
      }
    }
    ctx.fill();
  }
  for (let layer = 0; layer < 6; layer++) {
    const color = [
      "#946f9f",
      "#6b5c93",
      "#484e80",
      "#323c6b",
      "#1c2c53",
      "#101f3c",
    ][layer];
    const amp = 1 - layer * 0.108,
      freq = layer * 2.93;
    let y0 = 0;
    for (let x = 0; x < w; x += 2) {
      const q = x / w;
      const y =
        horizon -
        h *
          (0.022 +
            amp *
              (0.13 +
                0.065 * Math.sin(11 * q + freq) +
                0.048 * Math.sin(23 * q + freq * 2) +
                0.018 * Math.cos(69 * q + freq) +
                0.64 * Math.abs(q - moon / w) ** 1.14)) -
        random() * 3;
      y0 = x ? y0 * 0.72 + y * 0.28 : y;
      c.fillStyle = color;
      c.fillRect(x, y0, 2, horizon - y0);
      if (layer >= 2 && random() > 0.2)
        pine(
          c,
          x,
          y0 + 4,
          h * (0.005 + layer * 0.009) * (0.4 + random()),
          color,
        );
    }
  }
  const cabinX = moon + w * 0.114;
  c.fillStyle = "#101931";
  c.fillRect(cabinX - 23, horizon - 20, 46, 20);
  c.beginPath();
  c.moveTo(cabinX - 32, horizon - 18);
  c.lineTo(cabinX - 13, horizon - 35);
  c.lineTo(cabinX + 13, horizon - 35);
  c.lineTo(cabinX + 31, horizon - 18);
  c.fill();
  for (let x = -16; x <= 16; x += 12) {
    glow(c, cabinX + x, horizon - 12, 23, "#ff913475");
    c.fillStyle = "#ffce79";
    c.fillRect(cabinX + x, horizon - 15, 6, 8);
  }
  const front = sheet(),
    f = front.getContext("2d");
  for (const side of [0, 1]) {
    for (let i = 0; i < 72; i++) {
      const off = random() * 0.23,
        x = (side ? 1 - off : off) * w;
      const y = h * (0.67 + 0.08 * (0.23 - off));
      pine(f, x, y, h * (0.08 + (0.23 - off) * random() * 2.6), "#091732");
      f.fillStyle = "#091732";
      f.fillRect(x - 10, y - 5, 20, 10);
    }
  }
  for (let i = 0; i < w; i += 4) {
    const y =
      h *
      (0.95 -
        0.22 * Math.abs(i / w - 0.47) ** 1.3 +
        0.035 * Math.sin((9 * i) / w));
    f.fillStyle = "#06132a";
    f.fillRect(i, y, 4, h - y);
    for (let j = 0; j < 3; j++) {
      f.beginPath();
      f.moveTo(i, y + 5);
      f.lineTo(i - 9 + random() * 18, y - random() * h * 0.08);
      f.lineTo(i + 4, y + 6);
      f.fill();
    }
  }
  const sparks = Array.from({ length: 68 }, () => [
    random() * w,
    (0.45 + random() * 0.53) * h,
    random() * 7,
    random() * 1.6 + 0.65,
  ]);
  const mirror = sheet(),
    m = mirror.getContext("2d");
  m.translate(0, horizon * 2);
  m.scale(1, -1);
  m.drawImage(canvas, 0, 0);
  const stripe = Math.max(2, Math.round(h / 280));
  const tint = c.createLinearGradient(0, horizon, 0, h);
  tint.addColorStop(0, "#2e39754d");
  tint.addColorStop(1, "#081637e8");
  return (ctx, t) => {
    ctx.drawImage(canvas, 0, 0);
    for (let y = horizon; y < h; y += stripe) {
      const d = (y - horizon) / h,
        dx =
          (Math.sin(y * 0.23 + t * 1.9) * 12 +
            Math.cos(y * 0.79 - t * 2.1) * 19) *
          d;
      ctx.drawImage(mirror, 0, y, w, stripe, dx - 12, y, w + 24, stripe);
    }
    ctx.fillStyle = tint;
    ctx.fillRect(0, horizon, w, h - horizon);
    for (let i = 1; i < 86; i++) {
      const a = i * 0.277 + t * 0.85;
      ctx.fillStyle =
        "rgba(255,221,183," + (0.18 + 0.14 * Math.sin(a + i)) + ")";
      ctx.fillRect(
        moon + Math.sin(i * 211) * r * (0.3 + i / 90) + Math.cos(a) * 6,
        horizon + (i / 86) ** 1.25 * h * 0.313,
        3 + (1 + Math.sin(a)) * r * 0.23,
        1 + h / 1500,
      );
    }
    ctx.drawImage(front, 0, 0);
    for (const [x, y, phase, r] of sparks) {
      const f = 0.55 + 0.45 * Math.sin(phase * 6 + t * (0.75 + phase / 6)),
        xx = x + 12 * Math.cos(t * 0.54 + phase),
        yy = y + 14 * Math.sin(t * 0.7 + phase);
      ctx.globalAlpha = f;
      glow(ctx, xx, yy, r * 8, "#ffbe40aa");
      dot(ctx, xx, yy, r, "#ffffbd");
    }
    ctx.globalAlpha = 1;
  };
}

export default function Forest({ running, rewind }) {
  const canvas = useRef(null),
    scene = useGlassScene(),
    elapsed = useRef(0),
    paint = useRef(null);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d", { alpha: false });
    const resize = () => {
      const scale = Math.min(
        devicePixelRatio,
        1.75,
        1536 / Math.max(el.clientWidth, el.clientHeight, 1),
      );
      const w = Math.round(el.clientWidth * scale),
        h = Math.round(el.clientHeight * scale);
      if (!w || !h) return;
      el.width = w;
      el.height = h;
      paint.current = landscape(w, h);
      paint.current(ctx, elapsed.current);
      scene?.invalidate(el);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const remove = scene?.addSource(el);
    return () => {
      observer.disconnect();
      remove?.();
    };
  }, [scene]);
  useEffect(() => {
    elapsed.current = 0;
    paint.current?.(canvas.current.getContext("2d"), 0);
    scene?.invalidate(canvas.current);
  }, [rewind, scene]);
  useEffect(() => {
    if (!running) return;
    const ctx = canvas.current.getContext("2d");
    let frame,
      prev = performance.now();
    function step(now) {
      if (now - prev >= 33) {
        elapsed.current += Math.min((now - prev) / 1000, 0.08);
        prev = now;
        paint.current?.(ctx, elapsed.current);
        scene?.requestFrame();
      }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [running, scene]);
  return <canvas className="bg" ref={canvas} aria-hidden="true" />;
}
