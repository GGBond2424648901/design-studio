import measured from "./visual13.json" with { type: "json" };
// Compare edge energy and occupied semantic regions. Colours and labels are not compared.
function match([a, b], [c, d]) {
  let delta = 0,
    energy = 0,
    union = 0,
    overlap = 0;
  for (let i = 0; i < a.length; i++) {
    const x = parseInt(a[i], 16),
      y = parseInt(c[i], 16);
    delta += Math.abs(x - y);
    energy += x + y;
  }
  for (let i = 0; i < b.length; i++) {
    const x = parseInt(b[i], 16),
      y = parseInt(d[i], 16);
    for (const group of [1, 2, 4, 8]) {
      if ((x | y) & group) union++;
      if (x & y & group) overlap++;
    }
  }
  return Math.round(55 * (1 - delta / Math.max(1, energy)) + (45 * overlap) / Math.max(1, union));
}
export function similarity(id, other) {
  if (!Object.hasOwn(measured, id) || !Object.hasOwn(measured, other)) return null;
  const [wide, phone] = measured[id].map((row, i) => match(row, measured[other][i]));
  const score = Math.round((wide + phone) / 2);
  return { id, other, wide, phone, score, review: score >= 78 || Math.max(wide, phone) >= 88 };
}
export function closest(id) {
  return Object.keys(measured)
    .filter((x) => x !== id)
    .map((x) => similarity(id, x))
    .sort((a, b) => b.score - a.score)[0];
}
