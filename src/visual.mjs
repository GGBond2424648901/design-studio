// A small, deterministic image descriptor. All inputs are decoded locally.
// The grid preserves spatial arrangement. Edges are compared independently from colour.
export const W = 32,
  H = 20;
export function describe(rgba) {
  if (rgba.length !== W * H * 4) throw Error("Unexpected sample size");
  const luma = new Float32Array(W * H),
    edges = new Float32Array(W * H * 2),
    color = new Float32Array(W * H * 3);
  for (let n = 0; n < W * H; n++) {
    const i = n * 4,
      r = rgba[i] / 255,
      g = rgba[i + 1] / 255,
      b = rgba[i + 2] / 255;
    luma[n] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    color.set([r, g, b], n * 3);
    if (n % W) edges[n * 2] = luma[n] - luma[n - 1];
    if (n >= W) edges[n * 2 + 1] = luma[n] - luma[n - W];
  }
  return { luma, color, edges };
}
const clamp = (x) => Math.max(0, Math.min(1, x));
// Local contrasts keep one recoloured tile from shifting the mean for every other tile.
export function similarity(a, b) {
  if (!a || !b) return null;
  let structure = 0,
    color = 0,
    edges = 0,
    blocks = 0;
  for (let y = 0; y < H; y += 4)
    for (let x = 0; x < W; x += 4) {
      let ma = 0,
        mb = 0,
        dot = 0,
        power = 0,
        dist = 0,
        edgeDot = 0,
        edgePower = 0;
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          const n = (j + y) * W + x + i,
            u = a.luma[n],
            v = b.luma[n];
          ma += u;
          mb += v;
          dot += u * v;
          power += u * u + v * v;
          for (let ch = 0; ch < 3; ch++)
            dist += Math.abs(a.color[n * 3 + ch] - b.color[n * 3 + ch]);
          for (let axis = 0; axis < 2; axis++) {
            const e = a.edges[n * 2 + axis],
              f = b.edges[n * 2 + axis];
            edgeDot += e * f;
            edgePower += e * e + f * f;
          }
        }
      ma /= 16;
      mb /= 16;
      const variance = Math.max(0, power - 16 * (ma * ma + mb * mb)),
        covariance = dot - 16 * ma * mb;
      structure +=
        clamp((2 * covariance + 0.005) / (variance + 0.005)) *
        (1 - Math.abs(ma - mb));
      edges += clamp((2 * edgeDot + 0.012) / (edgePower + 0.012));
      color += clamp(1 - (2 * dist) / 48);
      blocks++;
    }
  structure /= blocks;
  edges /= blocks;
  color /= blocks;
  const percent = (x) => Math.round(100 * x);
  return {
    score: percent(0.4 * structure + 0.35 * color + 0.25 * edges),
    structure: percent(structure),
    color: percent(color),
    edges: percent(edges),
  };
}
export function nearPairs(items, threshold = 90) {
  const pairs = [];
  for (let i = 0; i < items.length; i++)
    for (let j = 0; j < i; j++) {
      const score = similarity(items[i].vector, items[j].vector);
      if (score && score.score >= threshold)
        pairs.push({ first: items[j].id, second: items[i].id, ...score });
    }
  return pairs.sort((a, b) => b.score - a.score);
}
export function frameBoxes(layout, count) {
  const boxes = [];
  let x = 0,
    y = 0;
  const cols = layout === "spread" ? 3 : layout === "stack" ? 1 : 2;
  for (let i = 0; i <= count; i++) {
    const wide = layout === "spread" && (i === 0 || i === count);
    const width = wide ? 2 : 1,
      height = layout === "spread" && i === 0 && count === 2 ? 2 : 1;
    if (x + width > cols) {
      x = 0;
      y++;
    }
    if (layout === "spread" && count === 2) {
      boxes.push(
        [
          [0, 0, 2, 2],
          [2, 0, 1, 1],
          [2, 1, 1, 1],
        ][i],
      );
      continue;
    }
    boxes.push([x, y, width, height]);
    x += width;
  }
  const rows = Math.max(...boxes.map((b) => b[1] + b[3]));
  return boxes.map(([x, y, w, h]) => [x / cols, y / rows, w / cols, h / rows]);
}
