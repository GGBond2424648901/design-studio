/* Design Studio · MIT. Shared by site, Playground previews and standalone exports. */
(() => {
  const css = `[data-ds]{
 --ds-time:320ms;--ds-tone:#c7adff;--ds-gloss:0.23;--ds-blur:14px;--ds-rise:3px;--ds-lens:17%;
 --ds-interior:inset 0 1px rgb(255 255 255/var(--ds-gloss)),inset 0 -1px #ffffff0d,inset 0 0 0 1px #ffffff10;
 --ds-ease:cubic-bezier(.22,.84,.22,1)
}
[data-ds="rail"]{position:relative;isolation:isolate;scrollbar-width:none}
[data-ds="rail"]::before{
 content:"";position:absolute;left:0;top:50%;height:var(--ds-h,36px);border-radius:999px;
 background:linear-gradient(155deg,#fff1,transparent 55%),color-mix(in srgb,var(--ds-tone) var(--ds-lens),transparent);
 box-shadow:var(--ds-interior),0 2px 7px #0001;pointer-events:none;
 transform:translate3d(var(--ds-x,0px),-50%,0);width:var(--ds-w,0px);
 transition:transform var(--ds-time) var(--ds-ease),width var(--ds-time) var(--ds-ease)
}
[data-ds="rail"]:not([data-glide])::before{transition:none}
[data-ds="rail"]>*{position:relative}
[data-ds="shine"]{position:relative;overflow:hidden;isolation:isolate}
[data-ds="shine"]::before{position:absolute;content:"";pointer-events:none;inset:-45% 0;transform:translateX(-110%) skewX(-22deg);background:linear-gradient(90deg,transparent 15%,rgb(255 255 255/var(--ds-gloss)),transparent 85%)}
[data-ds="shine"]:is(:hover,:focus-visible)::before{transform:translateX(110%) skewX(-22deg);transition:transform calc(var(--ds-time) * 1.75) ease-out}
[data-ds="shine"] svg{transition:translate var(--ds-time) var(--ds-ease)}
[data-ds="shine"]:is(:hover,:focus-visible) svg{translate:var(--ds-rise) calc(-.65 * var(--ds-rise))}
[data-ds="float"],[data-ds="save"]{box-shadow:var(--ds-interior),0 4px 16px #0002;transition:translate var(--ds-time) var(--ds-ease),background-color .2s,opacity .2s,color .2s}
[data-ds="float"]:is(:hover,:focus-visible){translate:0 calc(-1 * var(--ds-rise))}
[data-ds="save"]:is(.active,[aria-pressed=true]) svg{animation:ds-saved calc(var(--ds-time)*1.2) var(--ds-ease);fill:currentColor;color:var(--ds-tone)}
@keyframes ds-saved{0%{transform:scale(.78)}42%{transform:scale(1.19) translateY(calc(-1 * var(--ds-rise)))}100%{transform:scale(1)}}
[data-ds="search"]{transition:box-shadow var(--ds-time),border-color var(--ds-time)}
[data-ds="search"] svg{transition:color var(--ds-time),translate var(--ds-time) var(--ds-ease)}
[data-ds="search"]:focus-within svg{color:var(--ds-tone);translate:var(--ds-rise) 0}
[data-ds="search"]:focus-within{border-color:var(--ds-tone);box-shadow:0 0 0 3px color-mix(in srgb,var(--ds-tone) var(--ds-lens),transparent),var(--ds-interior)}
@media(prefers-reduced-motion:reduce){
 [data-ds],[data-ds] svg,[data-ds]::before{animation:none!important;transition:none!important;translate:none!important}
 [data-ds="shine"]::before{display:none}
}`;
  const sheet = document.createElement("style");
  sheet.textContent = css;
  document.head.append(sheet);
  function rail(root) {
    let raf;
    const resize = new ResizeObserver(() => measure(false));
    function measure(glide) {
      const target = root.querySelector(
        ':scope > :is(.current,[aria-current="page"],[aria-pressed="true"])',
      );
      root.toggleAttribute("data-glide", glide);
      root.style.setProperty("--ds-x", (target?.offsetLeft || 0) + "px");
      root.style.setProperty("--ds-w", (target?.offsetWidth || 0) + "px");
      if (!target) return;
      const x = target.offsetLeft - root.scrollLeft;
      if (x < 0 || x + target.offsetWidth > root.clientWidth)
        root.scrollLeft += x + (target.offsetWidth - root.clientWidth) / 2;
    }
    const observe = () => {
      resize.disconnect();
      resize.observe(root);
      for (const el of root.children) resize.observe(el);
      measure(false);
    };
    const changes = new MutationObserver((ms) => {
      if (ms.some((m) => m.type === "childList")) observe();
      else {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => measure(true));
      }
    });
    changes.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-current", "aria-pressed", "class"],
    });
    observe();
    return () => {
      cancelAnimationFrame(raf);
      changes.disconnect();
      resize.disconnect();
    };
  }
  function circle(event, box, w, h) {
    const x = event?.detail ? event.clientX - box.left : box.width / 2;
    const y = event?.detail ? event.clientY - box.top : box.height / 2;
    return {
      x,
      y,
      radius: Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 2,
    };
  }
  window.DSMaterial = { css, rail, circle };
})();
