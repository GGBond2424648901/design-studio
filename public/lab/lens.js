// Design Studio, MIT. Glass HQ is loaded only for this isolated, disposable document.
const $ = (s) => document.querySelector(s),
  opts = new URLSearchParams(location.search);
const en = opts.get("lang") === "en",
  t = (zh, eng) => (en ? eng : zh);
document.documentElement.lang = en ? "en" : "zh-CN";
document.documentElement.toggleAttribute(
  "data-light",
  opts.get("theme") === "light",
);
const host = $("#lens"),
  pos = $("#pos"),
  engine = $("#engine"),
  buttons = [...document.querySelectorAll("[data-kind]")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const opaque = matchMedia(
  "(prefers-reduced-transparency: reduce), (prefers-contrast:more), (forced-colors:active)",
);
const art = ["helix", "forma", "lumen"];
let current = 0,
  kind = "regular",
  lens,
  instance,
  epoch = 0,
  failed = false;
host.ariaLabel = t("场景工具栏", "Scene toolbar");
if (en) {
  $("#prev").ariaLabel = "Previous image";
  $("#lines").ariaLabel = "Toggle grid";
  $("#next").ariaLabel = "Next image";
  $(".modes").ariaLabel = "Material";
  $("#label").textContent = "Position";
  buttons.forEach((b, i) => (b.textContent = ["Regular", "Clear", "Solid"][i]));
}
function move() {
  host.style.left = pos.value + "%";
  $("output").value = pos.value + "%";
  instance?.refreshGlass();
}
pos.oninput = move;
function slide(n) {
  current = (current + n + art.length) % art.length;
  $("#art").src = "../art/" + art[current] + ".webp";
  $("#title").textContent = ["Helix", "Forma", "Lumen"][current];
  $("#page").textContent = "0" + (current + 1) + " / 03";
  instance?.refreshGlass();
}
$("#art").onload = () => instance?.refreshGlass();
$("#prev").onclick = () => slide(-1);
$("#next").onclick = () => slide(1);
$("#lines").onclick = () => {
  const hide = ($(".grid").hidden = !$(".grid").hidden);
  $("#lines").setAttribute("aria-pressed", String(!hide));
  instance?.refreshGlass();
};
function clean() {
  lens?.remove();
  lens = null;
  host.removeAttribute("data-live");
  host.removeAttribute("data-fallback");
}
const support = () => {
  if (!(
    "OffscreenCanvas" in window &&
    "showPopover" in HTMLElement.prototype &&
    CSS.supports("color", "light-dark(white,black)")
  ))
    return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
};
let capable;
async function apply() {
  const ticket = ++epoch;
  const force = opaque.matches || opts.get("solid") === "1",
    resolved = force ? "solid" : kind;
  for (const b of buttons) {
    b.disabled = force && b.dataset.kind !== "solid";
    b.setAttribute("aria-pressed", String(b.dataset.kind === resolved));
  }
  if (resolved === "solid") {
    clean();
    engine.textContent = force
      ? t("系统实色偏好", "Reduced transparency")
      : t("实色", "Solid");
    return;
  }
  function fallback() {
    clean();
    const blur = CSS.supports("backdrop-filter", "blur(2px)");
    if (blur) host.dataset.fallback = resolved;
    engine.textContent = blur
      ? t("CSS 兼容模式", "CSS fallback")
      : t("实色回退", "Solid fallback");
  }
  if (failed || !(capable ??= support())) {
    fallback();
    return;
  }
  try {
    instance ??= await import("./glass-hq/index.js");
    if (ticket !== epoch) return;
    const params = {
      radius: "capsule",
      material: resolved,
      appearance: "dark",
      tint:
        resolved === "clear" ? "rgba(16, 15, 34, .5)" : "rgba(32, 30, 54, .28)",
    };
    if (!lens)
      lens = instance.glass(host, {
        ...params,
        interactive: !reduced.matches && opts.get("quiet") !== "1",
      });
    else lens.update(params);
    host.setAttribute("data-live", "");
    engine.textContent =
      "WebGL2 · " + (resolved === "clear" ? "Clear" : "Regular");
    instance.refreshGlass();
  } catch {
    if (ticket === epoch) {
      failed = true;
      fallback();
    }
  }
}
buttons.forEach(
  (b) =>
    (b.onclick = () => {
      kind = b.dataset.kind;
      apply();
    }),
);
reduced.addEventListener("change", () => {
  clean();
  apply();
});
opaque.addEventListener("change", apply);
document.addEventListener(
  "webglcontextlost",
  () => {
    failed = true;
    apply();
  },
  true,
);
window.addEventListener("pagehide", () => {
  ++epoch;
  clean();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) apply();
});
apply();
