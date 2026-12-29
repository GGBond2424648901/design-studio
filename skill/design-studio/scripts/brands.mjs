import {studios} from "./studios13.mjs"
export const experience=id=>Object.hasOwn(studios,id)?{tier:"flagship",journey:studios[id][0]}:{tier:"quick"}
import db from "./studies.json" with { type: "json" };
export const { specs, groups, rev, repo } = db;
const index = new Map(specs.map((x) => [x.id, x]));
export const roles = ["base", "color", "typeface", "shape", "motion"];
export const directions12 = ["story", "scene", "task"];
export const study = (id) => index.get(id);
export const reference = (id) => repo + "/blob/" + rev + "/design-md/" + id + "/DESIGN.md";
export const notices12 =
  "Interface and original vectors · Design Studio\n" +
  db.own +
  "\n\nIndependent design studies · VoltAgent\n" +
  repo +
  "\n" +
  repo +
  "/blob/" +
  rev +
  "/LICENSE\n" +
  db.license +
  "\nBrand names are references only. No endorsement, logos, official source, third-party fonts or media are supplied. Examples use fictional data and simulated actions. Motion and responsive choices are by Design Studio.\n";
export const previewLink = (id) =>
  "https://ggbond2424648901.github.io/design-studio/#workshop/themes/docs/" + encodeURIComponent(id);
export const validMix = (m) =>
  m &&
  typeof m === "object" &&
  !Array.isArray(m) &&
  index.has(m.base) &&
  Object.keys(m).every((k) =>
    k === "angle" ? directions12.includes(m[k]) : roles.includes(k) && index.has(m[k]),
  );
export function validBrands(b) {
  return (
    b === undefined ||
    !!(
      b &&
      typeof b === "object" &&
      !Array.isArray(b) &&
      Object.keys(b).every((k) => directions12.includes(k) && validMix(b[k]))
    )
  );
}
export function cleanMix(m) {
  if (!validMix(m)) throw Error("Unknown study or role");
  return {
    ...(m.angle ? { angle: m.angle } : {}),
    ...Object.fromEntries(
      roles.filter((k) => k === "base" || (m[k] && m[k] !== m.base)).map((k) => [k, m[k]]),
    ),
  };
}
export const tempos = {
  pulse: 320,
  spring: 410,
  slide: 260,
  snap: 150,
  drift: 570,
  unfold: 360,
  trace: 490,
  bloom: 430,
  type: 185,
  zoom: 290,
  fade: 220,
};
export function luminance(hex) {
  return hex
    .slice(1)
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .reduce(
      (r, v, i) =>
        r + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4),
      0,
    );
}
export function inkOn(color) {
  return luminance(color) > 0.179 ? "#000000" : "#ffffff";
}
const stacks = {
  sans: 'Arial, "PingFang SC", "Microsoft YaHei", sans-serif',
  serif: 'Georgia, "Songti SC", serif',
  mono: "Consolas, monospace",
  narrow: '"Arial Narrow", Impact, sans-serif',
};
export function recipe(m) {
  const mix = cleanMix(m),
    [base, c, f, s, t] = roles.map((k) => study(mix[k] || mix.base));
  const font = '"' + f.face.replace(/[^A-Za-z0-9 .-]/g, "") + '", ' + stacks[f.family];
  const dark = luminance(c.bg) < 0.26;
  const vars = {
    "color-paper": c.bg,
    "color-paper-2": "color-mix(in srgb," + c.ink + " 6%," + c.bg + ")",
    "color-ink": c.ink,
    "color-muted": "color-mix(in srgb," + c.ink + " 74%," + c.bg + ")",
    "color-accent": c.accent,
    "color-accent-2": "color-mix(in srgb," + c.accent + " 26%," + c.bg + ")",
    "color-accent-ink": inkOn(c.accent),
    "font-display": font,
    "radius-card": Math.min(30, s.radius) + "px",
    "tracking-display": f.tracking + "em",
    "display-weight": f.weight,
    "study-gap": s.gap + "px",
    "study-radius": s.radius + "px",
    "study-duration": tempos[t.motion] + "ms",
    "study-size": Math.max(25, Math.min(f.height, 108)) + "px",
  };
  const sources = roles
    .map((k) => mix[k])
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((id) => ({
      id,
      title: study(id).title,
      author: "VoltAgent",
      reference: reference(id),
      site: repo,
      hash: study(id).hash,
      license: "MIT",
      licenseUrl: repo + "/blob/" + rev + "/LICENSE",
      roles: roles.filter((k) => (mix[k] || mix.base) === id),
    }));
  return {
    ...base,
    ...experience(base.id),
    fontMetrics: { ...f.fontMetrics, buttonPadding: s.fontMetrics.buttonPadding },
    bg: c.bg,
    ink: c.ink,
    accent: c.accent,
    face: f.face,
    height: f.height,
    weight: f.weight,
    tracking: f.tracking,
    family: f.family,
    radius: s.radius,
    gap: s.gap,
    motion: t.motion,
    ms: tempos[t.motion],
    vars,
    dark,
    mix,
    sources,
    name: sources.map((o) => o.title).join(" × "),
  };
}
export function brandTheme(m, original) {
  if (!validMix(m)) return original;
  const b = recipe(m);
  return {
    ...original,
    brand: b.mix,
    vars: b.vars,
    name: b.name,
    dark: b.dark,
    display: { ...original.display, face: b.face },
    genre: groups[b.group][1],
  };
}
export function brandNotes(m) {
  const s = recipe(m);
  return [
    "## " + s.name + " · Design Studio 13",
    s.tier==="flagship"?s.journey.intent+" / "+s.journey.flow:
    (s.mix.angle || s.layout) + " / " + s.art + " / " + s.task,
    "Typeface reference · " +
      s.face +
      " · " +
      s.weight +
      " · " +
      s.tracking +
      "em · use locally licensed faces or system fallback",
    "Rhythm · " +
      s.gap +
      "px / " +
      s.radius +
      "px · " +
      s.motion +
      " " +
      s.ms +
      "ms · reduce to immediate change on request",
    "Independent implementation. Fictional data. Interactions and responsive adaptation by Design Studio.",
    ...s.sources.map(
      (x) =>
        "- " +
        x.roles.join(" + ") +
        " · " +
        x.title +
        " · VoltAgent · MIT · " +
        x.reference +
        " · " +
        x.site +
        " · " +
        x.licenseUrl +
        " · SHA-256 " +
        x.hash,
    ),
  ].join("\n");
}
export function searchStudies(q = "") {
  const words = q.toLowerCase().trim().split(/\s+/);
  return specs
    .filter((x) =>
      words.every((w) =>
        [
          x.id,
          x.title,
          x.face,
          x.layout,
          x.art,
          x.task,
          x.motion,
          experience(x.id).tier,experience(x.id).journey?.flow,x.head,
          x.note,
          x.bg,
          x.ink,
          x.accent,
          ...groups[x.group],
        ]
          .join(" ")
          .toLowerCase()
          .includes(w),
      ),
    )
    .map(({ id, title, head, group, layout, task, motion }) => ({
      id,
      title,
      head,
      group: groups[group],
      layout,
      task,
      motion,
      ...experience(id),
      preview: previewLink(id),
      reference: reference(id),
      site: repo,
      author: "VoltAgent",
      license: "MIT",
    }));
}
