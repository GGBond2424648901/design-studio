// A single runtime for sandboxed previews and exported documents. No remote calls.
export const interaction=String.raw`(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s));
  const body = document.body,
    kind = body.dataset.kind,
    picks = all("[data-pick]"),
    days = all("[data-day]"),
    input = $("[data-field]"),
    out = $("output"),
    total = $("[data-total]"),
    go = $("[data-go] span"),
    label = go.textContent,
    zh = document.documentElement.lang === "zh-CN",
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const items = picks.map((p) => p.querySelector("span").textContent),
    caption = $("[data-caption]"),
    art = $(".art");
  let i = 0,
    day = 13,
    done = new Set(),
    basket = 0,
    frame = 0,
    step = 0,
    start = 0,
    edited = items.slice(),
    extra = 0;
  const t = (x, y) => (zh ? x : y);
  const name = () => items[i];
  const code = ["const theme = 'dawn'\nrender(theme)", "main { padding: 24px; }", "<main>Welcome</main>"];
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    go.textContent = label;
  }
  function time() {
    return name() + " · 00:" + String(Math.floor(input.value * 0.48)).padStart(2, "0") + " / 00:48";
  }
  function visual() {
    const r = kind === "car" || kind === "product" ? Number(input.value) : 0;
    const progress = kind === "timeline" || kind === "playlist" ? Number(input.value) / 100 : 0;
    art.style.transform = "scale(" + (1 + i * 0.045 + progress * 0.15) + ") rotate(" + r + "deg)";
    art.style.filter =
      "hue-rotate(" + (i * 61 + extra + progress * 100) + "deg) saturate(" + (1 + i * 0.28) + ")";
    caption.textContent = name();
    $("figcaption b").textContent = "0" + (i + 1);
  }
  function table(rows) {
    const el = $("tbody");
    el.replaceChildren();
    rows.forEach((row) => {
      const tr = el.insertRow();
      row.forEach((x) => (tr.insertCell().textContent = x));
    });
  }
  function currentEssay() {
    return (
      name() +
      " — " +
      (zh
        ? [
            "从目标和受众出发，勾勒项目的关键体验。",
            "用内容层级、留白和节奏组织信息。",
            "查看项目成果并记录关键决策。",
          ][i]
        : [
            $(".headline p").textContent +
              " The first signals emerged from a small group of field interviews.",
            "The team compared three approaches in the field, looking for patterns that held across contexts.",
            "The next chapter turns to practical experiments and the questions still open.",
          ][i])
    );
  }
  function render() {
    body.dataset.choice = i;
    picks.forEach((p, n) => {
      p.setAttribute("aria-pressed", n === i);
      p.classList.toggle("done", done.has(n));
      p.querySelector("i").textContent = done.has(n) ? "✓" : "↗";
    });
    days.forEach((d) => d.setAttribute("aria-pressed", +d.dataset.day === day));
    visual();
    const v = input ? input.value.trim() : "";
    let line = name();
    if (kind === "chart") {
      const dataset = {
        stripe: [248, 1721, 8432],
        chase: [471, 1698, 5732],
        binance: [183, 429, 215],
        coinbase: [2135, 2330, 2197],
        kraken: [92, 157, 121],
        mercury: [27620, 12470, 15150],
        mixpanel: [8240, 4944, 1978],
        posthog: [3728, 2864, 864],
        snowflake: [57, 263, 182],
      }[body.dataset.id] || [248, 1721, 8432];
      const base = dataset[i];
      total.textContent = base.toLocaleString("en-US") + " · " + name();
      $("polyline").setAttribute(
        "points",
        Array.from(
          { length: 30 },
          (_, n) =>
            n * 12.3 +
            "," +
            (57 - 1.2 * n + Math.sin(n * (i + 0.6 + (base % 17) * 0.08)) * 13 + Math.sin(n / 2) * 8),
        ).join(" "),
      );
      line = "Change  +" + ((base % 117) / 10 + 1).toFixed(1) + "%";
    }
    if (kind === "stay")
      line = name() + " · Sep " + day + " – " + (day + Number(v)) + " · $" + [120, 145, 166][i] * Number(v);
    if (kind === "book") line = "Sep " + day + " · " + name() + " UTC";
    if (kind === "talk") line = (zh ? "本地模拟 · " : "Local draft · ") + name();
    if (kind === "convert") {
      total.textContent = (Number(v) * [0.91, 0.78, 149][i]).toFixed(2) + " " + name();
      line = "Illustrative rate · " + [0.91, 0.78, 149][i];
    }
    if (kind === "tasks" || kind === "build" || kind === "flow") {
      $("progress").value = done.size;
      line = done.size + "/3 · " + name();
      go.textContent = done.has(i) ? t("撤销", "Undo") : label;
    }
    if (kind === "ride") line = (v || "Pickup") + " → " + name() + " · " + [6, 9, 13][i] + " min";
    if (kind === "essay" && done.has(i)) line = currentEssay();
    if (kind === "code") line = v.split("\n").length + " lines · " + name();
    if (kind === "edit" || kind === "make" || kind === "mail") {
      caption.textContent = v || name();
      line = name() + " · " + v.length + " characters";
    }
    if (kind === "playlist" || kind === "timeline") line = time();
    if (kind === "cards") {
      total.textContent = "•••• " + [3802, 4907, 7396][i];
      line = name() + (done.has(i) ? " · Preferred" : "");
    }
    if (kind === "query") {
      const rows = ["North", "West", "East"]
        .map((z, n) => [z, (i + 2) * (n + 1) * 37])
        .filter((row) => row.join(" ").toLowerCase().includes(v.toLowerCase()));
      table(rows);
      line = name() + " · " + rows.length + " rows";
    }
    if (kind === "compare") {
      table([
        ["Sample index", 83 + i * 4],
        ["Capacity", (i + 1) * 128],
      ]);
      line = "0" + (i + 1) + " / 03 · " + name();
    }
    if (kind === "shop") line = name() + " × " + v + "  ·  " + t("已选 ", "In bag ") + basket;
    if (kind === "gallery") line = name() + " · " + done.size + " saved";
    if (kind === "product" || kind === "car") line = name() + " · " + v + "°";
    if (kind === "find") {
      picks.forEach((b, n) => (b.hidden = !items[n].toLowerCase().includes(v.toLowerCase())));
      const first = picks.findIndex((b) => !b.hidden);
      if (first >= 0 && picks[i].hidden) return choose(first);
      $("[data-go]").disabled = first === -1;
      line = picks.filter((p) => !p.hidden).length + " results";
    }
    out.textContent = line;
  }
  function refresh() {
    body.dataset.step = ++step;
    body.classList.remove("change");
    void body.offsetWidth;
    body.classList.add("change");
  }
  function choose(n) {
    stop();
    i = n;
    extra = 0;
    if (kind === "essay") go.textContent = done.has(n) ? t("收起", "Close") : label;
    if (kind === "code") input.value = code[i];
    if (["edit", "mail", "make"].includes(kind)) input.value = edited[i];
    if (kind === "timeline" || kind === "playlist") input.value = 0;
    render();
    refresh();
  }
  function tick(now) {
    const val = Math.min(100, (now - start) / 480);
    if (+input.value !== Math.floor(val)) {
      input.value = Math.floor(val);
      out.textContent = time();
      if (!reduced.matches) visual();
    }
    if (val === 100) stop();
    else frame = requestAnimationFrame(tick);
  }
  picks.forEach((p, n) => (p.onclick = () => choose(n)));
  days.forEach(
    (d) =>
      (d.onclick = () => {
        day = +d.dataset.day;
        render();
        refresh();
      }),
  );
  if (input)
    input.oninput = () => {
      if (frame) start = performance.now() - Number(input.value) * 480;
      render();
    };
  if (input && input.tagName === "INPUT")
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        $("[data-go]").click();
      }
    });
  $("[data-go]").onclick = (e) => {
    if (input && !input.reportValidity()) return;
    e.preventDefault();
    const v = input ? input.value.trim() : "";
    const current = name();
    const toggle = () => (done.has(i) ? done.delete(i) : done.add(i));
    let result = "";
    if (kind === "talk") {
      const log = $("[data-log]"),
        entry = document.createElement("p");
      entry.textContent = (v || current) + " · " + t("已加入对话", "Added to thread");
      log.append(entry);
      if (log.children.length > 3) log.firstChild.remove();
      input.value = "";
      log.scrollTop = log.scrollHeight;
      result = t("已发送至本地示例", "Sent to local demo");
    } else if (["timeline", "playlist"].includes(kind)) {
      if (frame) {
        stop();
        result = "Paused · " + time();
      } else {
        if (+input.value === 100) input.value = 0;
        start = performance.now() - Number(input.value) * 480;
        go.textContent = "Pause";
        frame = requestAnimationFrame(tick);
      }
    } else if (["tasks", "build", "flow"].includes(kind)) {
      toggle();
      result = current + (done.has(i) ? t(" · 已完成", " · Complete") : t(" · 待处理", " · Pending"));
      if (done.has(i) && done.size < 3) i = picks.findIndex((_, n) => !done.has(n));
    } else if (kind === "shop") {
      basket += Number(v);
      result = current + " · " + t("已选 ", "In bag ") + basket;
    } else if (kind === "essay") {
      toggle();
      result = done.has(i) ? currentEssay() : "";
      go.textContent = done.has(i) ? t("收起", "Close") : label;
    } else if (kind === "cards") {
      done = new Set([i]);
    } else if (kind === "make") {
      extra = (extra + 83) % 360;
      result = "Variation " + (step + 1) + " · " + (v || current);
    } else if (["mail", "edit", "code"].includes(kind)) {
      edited[i] = v;
      if (kind === "code") code[i] = v;
      done.add(i);
      result = "✓ " + current + " · " + v.slice(0, 76);
    } else if (kind === "query") {
      result = "✓ " + current + " · " + all("tbody tr").length + " records returned";
    } else if (kind === "chart") {
      const k = body.dataset.id;
      result =
        current +
        " · " +
        (k === "mixpanel"
          ? ["100% of sessions", "60% activated", "24% retained"][i]
          : k === "posthog"
            ? ["3,728 sessions", "2,864 new", "864 returning"][i]
            : k === "snowflake"
              ? ["57 compute units", "263 GB storage", "182 shares"][i]
              : k === "mercury"
                ? ["32 deposits", "19 payments", "Cash +15,150"][i]
                : ["binance", "coinbase", "kraken"].includes(k)
                  ? ["Low −2.1% · High +8.7%", "Low −1.6% · High +6.4%", "Low −6.8% · High +12.1%"][i]
                  : [21, 97, 384][i] + " sample transactions · " + [9, 36, 148][i] + " returning");
    } else if (kind === "compare") {
      result = items.map((x, n) => x + " " + (83 + n * 4)).join("  /  ");
    } else if (kind === "find") {
      result =
        current + " · " + ["Quick overview", "Field guide", "Details"][i] + " · " + $("h1").textContent;
    } else if (["product", "car", "convert", "book", "ride", "stay"].includes(kind)) {
      render();
      result =
        "✓ " + out.textContent + (kind === "convert" ? " · " + total.textContent : "") + " · Preview";
    } else {
      toggle();
      result = current + (done.has(i) ? t(" · 已保存", " · Saved") : t(" · 已移除", " · Removed"));
    }
    render();
    if (result) out.textContent = result;
    refresh();
  };
  $("[data-reset]").onclick = () => {
    stop();
    done.clear();
    basket = 0;
    day = 13;
    step = 0;
    edited = items.slice();
    code.splice(
      0,
      3,
      "const theme = 'dawn'\nrender(theme)",
      "main { padding: 24px; }",
      "<main>Welcome</main>",
    );
    $("form").reset();
    const log = $("[data-log]");
    if (log) log.replaceChildren();
    choose(0);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  choose(0);
})();
`;
