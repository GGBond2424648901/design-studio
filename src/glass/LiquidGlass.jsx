import { createPortal } from "react-dom";
import React, {
  useState as state,
  useEffect as effect,
  useLayoutEffect as layout,
  useRef as ref,
  useCallback,
} from "react";
import { GlassScene } from "./liquidui/react/scene";
import { GlassSurface } from "./liquidui/react/surface";
import { GlassButton } from "./liquidui/react/button";
import { GlassColorPicker } from "./liquidui/react/color-picker";
import { GlassSwitch } from "./liquidui/react/switch";
import { GlassSlider } from "./liquidui/react/slider";
import { GlassGroup } from "./liquidui/react/group";
import { useGlassScene } from "./liquidui/react/hooks";
import {
  createSpring,
  springTo,
  stepSpring,
  springSet,
} from "./liquidui/core/spring";
import {
  Wifi,
  Bluetooth,
  Plane,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Check,
  ArrowUpRight,
  Code2,
  Upload,
  RotateCcw,
  Play,
  Pause,
  Settings2,
  Maximize,
  Minimize,
  X,
  Download,
  Copy,
  Info,
  ChevronRight,
  SlidersHorizontal,
  Palette,
  Gamepad2,
  Blend,
  Cloud,
  Sparkles,
  Bookmark,
  Trash2,
  Link2,
} from "lucide-react";
import { useEnglish } from "../locale";
import { optics } from "./optics";
import Forest from "./Forest";
import provenance from "./revisions.json";
import license from "./liquidui/LICENSE?raw";
import specLicense from "./SPEC-LICENSE?raw";
import "./glass.css";

const scenes = [
  ["center", "控制中心", "Controls", SlidersHorizontal],
  ["color", "取色器", "Picker", Palette],
  ["merge", "液态融合", "Fusion", Blend],
  ["forest", "森林菜单", "Forest", Gamepad2],
];
const credits = [
  {
    author: "Leo66Gao · LiquidUI",
    site: "https://liquidui.pages.dev/",
    reference:
      "https://github.com/Leo66Gao/Liquid-Glass/tree/" + provenance.library,
    license: "MIT",
    proof:
      "https://github.com/Leo66Gao/Liquid-Glass/blob/" +
      provenance.library +
      "/LICENSE",
  },
  {
    author: "Duoasa · Liquid Glass Design Spec",
    site: "https://github.com/Duoasa/Liquid-Glass-Design-Spec",
    reference:
      "https://github.com/Duoasa/Liquid-Glass-Design-Spec/blob/" +
      provenance.spec +
      "/tokens.json",
    license: "MIT",
    proof:
      "https://github.com/Duoasa/Liquid-Glass-Design-Spec/blob/" +
      provenance.spec +
      "/LICENSE",
  },
  {
    author: "Design Studio · Lantern Lake",
    site: "https://ggbond2424648901.github.io/design-studio/",
    reference:
      "https://github.com/GGBond2424648901/design-studio/blob/main/src/glass/Forest.jsx",
    license: "MIT",
    proof:
      "https://github.com/GGBond2424648901/design-studio/blob/main/LICENSE",
  },
  ...[
    ["Stefanus Martanto Setyo Husodo", "GKR1tBkmW3M"],
    ["Samuel Zeller", "9RqA6tnT0gA"],
    ["Stefan Kunze", "1-C334jLxG0"],
    ["Greg Rakozy", "oMpAz-DN-9I"],
  ].map(([author, id]) => ({
    author,
    reference: "https://unsplash.com/photos/" + id,
    site: "https://unsplash.com/",
    license: "Unsplash",
    proof: "https://unsplash.com/license",
  })),
];
const photos = ["pier", "summit", "cove", "stars"].map(
  (n) => import.meta.env.BASE_URL + "art/glass-" + n + ".webp",
);
const preset = {
  kind: "regular",
  bg: 0,
  veil: 48,
  bend: 110,
  frost: 70,
  radius: 26,
  shine: 130,
  specular: true,
  damping: 80,
  response: 540,
  spacing: 12,
  reduced: false,
};
const modeList = ["regular", "clear", "solid"];
const useText = () => {
  const en = useEnglish();
  return (zh, eng) => (en ? eng : zh);
};

const probe = () => {
  try {
    const w = document.createElement("canvas").getContext("webgl2");
    const ok =
      !!w &&
      typeof Worker === "function" &&
      typeof OffscreenCanvas === "function";
    w?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
};
const capable = probe();

const stamp = () =>
  new Date().toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
function usePreference(name) {
  const media = React.useMemo(
      () => matchMedia("(prefers-" + name + ": reduce)"),
      [name],
    ),
    [v, set] = state(media.matches);
  effect(() => {
    const fn = () => set(media.matches);
    media.addEventListener("change", fn);
    return () => media.removeEventListener("change", fn);
  }, [media]);
  return v;
}
function IconBtn({ as: Icon, label, ...p }) {
  return (
    <button
      type="button"
      className="ico"
      title={label}
      aria-label={label}
      {...p}
    >
      <Icon size={18} />
    </button>
  );
}
function Track({
  label,
  v,
  min = 0,
  max = 100,
  step = 1,
  set,
  unit = "%",
  disabled = false,
}) {
  return (
    <label className="track">
      <div>
        <span>{label}</span>
        <output>
          {v}
          {unit}
        </output>
      </div>
      <input
        aria-label={label}
        disabled={disabled}
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        style={{ "--pct": (100 * (v - min)) / (max - min) + "%" }}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  );
}
function Switch({ label, v, set, locked }) {
  return (
    <button
      className="switchrow"
      aria-label={label}
      role="switch"
      aria-checked={v}
      disabled={locked}
      onClick={() => set(!v)}
    >
      <span>{label}</span>
      <i />
    </button>
  );
}
function Bridge({ signature, report, stage }) {
  const scene = useGlassScene();
  layout(() => {
    scene?.invalidate();
  }, [signature, scene]);
  effect(() => {
    if (!scene) return;
    let active = true;
    const stop = scene.telemetry.subscribe((r) => {
      if (active) report(r);
    });
    return () => {
      active = false;
      stop();
    };
  }, [scene, report]);
  return null;
}
const bright = "#448aff";
function Hub({ p, settings, set, plain }) {
  const t = useText();
  const [clock, tick] = state(stamp);
  effect(() => {
    const id = setInterval(() => tick(stamp()), 10000);
    return () => clearInterval(id);
  }, []);
  const { wifi, blue, air, night, brightness, volume, focus } = settings;
  const tiles = [
    [
      "wifi",
      t("无线网络", "Wi-Fi"),
      Wifi,
      wifi ? t("工作室", "Studio") : t("已关闭", "Off"),
    ],
    [
      "blue",
      t("蓝牙", "Bluetooth"),
      Bluetooth,
      blue ? t("已开启", "On") : t("已关闭", "Off"),
    ],
    [
      "air",
      t("飞行模式", "Airplane"),
      Plane,
      air ? t("已开启", "On") : t("已关闭", "Off"),
    ],
    [
      "night",
      t("夜览", "Night shift"),
      Moon,
      night ? t("暖色", "Warm") : t("已关闭", "Off"),
    ],
  ];
  const click = (k) => {
    if (k === "air")
      set(
        air
          ? { air: false, wifi: true, blue: true }
          : { air: true, wifi: false, blue: false },
      );
    else
      set({
        [k]: !settings[k],
        ...(["wifi", "blue"].includes(k) ? { air: false } : {}),
      });
  };
  const bar = (k, icon, label) => (
    <div className="volume">
      {icon}
      {plain ? (
        <input
          aria-label={label}
          type="range"
          min="0"
          max="100"
          value={settings[k]}
          onChange={(e) => set({ [k]: +e.target.value })}
        />
      ) : (
        <GlassSlider
          aria-label={label}
          min={0}
          max={100}
          step={1}
          value={settings[k]}
          onValueChange={(v) => set({ [k]: v })}
          getValueText={(v) => v + "%"}
          style={{ flex: 1, minWidth: 0 }}
        />
      )}
      <output>{settings[k]}%</output>
    </div>
  );
  return (
    <GlassSurface className="glass hub" radius={p.radius} floating>
      <div className="hubhead">
        <h2>{t("控制中心", "Control Center")}</h2>
        <span>{clock}</span>
      </div>
      <div className="tiles">
        {tiles.map(([k, title, I, extra]) => (
          <button
            key={k}
            aria-pressed={settings[k]}
            onClick={() => click(k)}
            style={{
              "--c":
                k === "air" ? "#ef9b31" : k === "night" ? "#895ef6" : bright,
            }}
          >
            <i>
              <I size={21} />
            </i>
            <span>
              {title}
              <small>{extra}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="bars">
        {bar("brightness", <Sun size={21} />, t("屏幕亮度", "Brightness"))}
        {bar(
          "volume",
          volume ? <Volume2 size={21} /> : <VolumeX size={21} />,
          t("演示音量", "Demo volume"),
        )}
      </div>
      <div className="focus">
        <Moon size={20} />
        <span>{t("专注模式", "Focus")}</span>
        {plain ? (
          <Switch
            label={t("专注模式", "Focus")}
            v={focus}
            set={(v) => set({ focus: v })}
          />
        ) : (
          <GlassSwitch
            aria-label={t("专注模式", "Focus")}
            checked={focus}
            onCheckedChange={(v) => set({ focus: v })}
          />
        )}
      </div>
    </GlassSurface>
  );
}
function Wheel({ color, change, commit, committed, copy, p }) {
  const t = useText();
  const [draft, set] = state(color);
  effect(() => set(color), [color]);
  const finish = () => {
    if (/^#[0-9a-f]{6}$/i.test(draft)) {
      change(draft.toLowerCase());
      commit(draft.toLowerCase());
    } else set(color);
  };
  return (
    <GlassSurface className="glass picker" radius={p.radius} floating>
      <div className="hubhead">
        <h2>{t("色彩", "Color")}</h2>
        <span>HEX</span>
      </div>
      <GlassColorPicker
        aria-label={t("色相与饱和度", "Hue and saturation")}
        size={225}
        value={color}
        onValueChange={change}
        onValueCommit={commit}
      />
      <div className="field">
        <i style={{ background: color }} />
        <input
          aria-label={t("十六进制颜色", "Hex color")}
          spellCheck={false}
          value={draft}
          onChange={(e) => set(e.target.value)}
          onBlur={finish}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
            if (e.key === "Escape") set(color);
          }}
          maxLength={7}
        />
        <IconBtn
          as={Copy}
          label={t("复制色值", "Copy color")}
          onClick={() => copy(color)}
        />
      </div>
      <div className="recents">
        {committed.map((x) => (
          <button
            key={x}
            title={x}
            aria-label={t("选用 ", "Select ") + x}
            onClick={() => {
              change(x);
              commit(x);
            }}
            style={{ background: x }}
          >
            {x === color && <Check size={15} />}
          </button>
        ))}
      </div>
    </GlassSurface>
  );
}
function Merge({ p, quiet }) {
  const t = useText();
  const spring = ref(createSpring(0)),
    [progress, setT] = state(0),
    [open, set] = state(false),
    scene = useGlassScene();
  const drag = ref(false),
    [held, hold] = state(false);
  effect(() => {
    if (held) return;
    const s = spring.current,
      goal = open ? 1 : 0;
    if (quiet) {
      springSet(s, goal);
      setT(goal);
      return;
    }
    springTo(s, goal, {
      response: p.response / 1000,
      dampingRatio: p.damping / 100,
    });
    let prev = performance.now(),
      id;
    const step = (now) => {
      stepSpring(s, Math.max(0, (now - prev) / 1000));
      prev = now;
      setT(s.value);
      if (s.active) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [open, quiet, p.damping, p.response, held]);
  layout(() => {
    scene?.requestFrame();
  }, [scene, progress]);
  const gap = Math.max(0, Math.min(100, 75 * progress));
  const update = (e) => {
    if (!drag.current) return;
    const v = Math.max(
      0,
      Math.min(1, (e.clientX - drag.current.x) / 86 + drag.current.start),
    );
    springSet(spring.current, v);
    setT(v);
  };
  function end(e) {
    if (!drag.current) return;
    const { x } = drag.current;
    drag.current = false;
    hold(false);
    set(Math.abs(e.clientX - x) < 4 ? !open : spring.current.value > 0.5);
  }
  return (
    <div className="merge">
      <GlassGroup
        spacing={p.spacing}
        className="bubbles"
        aria-label={t("液态融合演示", "Liquid fusion")}
      >
        <GlassSurface
          className="orb"
          radius="capsule"
          style={{ left: "calc(50% - " + (77 + gap / 2) + "px)" }}
        >
          <Cloud size={34} />
        </GlassSurface>
        <GlassSurface
          className="orb pull"
          radius="capsule"
          as="button"
          aria-label={t("拖动水滴或切换融合", "Drag droplet or toggle fusion")}
          style={{ left: "calc(50% + " + (-3 + gap / 2) + "px)" }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, start: progress };
            hold(true);
          }}
          onPointerMove={update}
          onPointerUp={end}
          onPointerCancel={() => {
            drag.current = false;
            hold(false);
          }}
          onClick={(e) => {
            if (e.detail === 0) set((x) => !x);
          }}
        >
          <Sparkles size={33} />
        </GlassSurface>
      </GlassGroup>
      <button className="replay" onClick={() => set((x) => !x)}>
        {open
          ? t("重新融合", "Merge droplets")
          : t("分离水滴", "Separate droplets")}
      </button>
    </div>
  );
}
function ForestMenu({ p, running, pause, restart, quiet, settings, set }) {
  const t = useText();
  const [open, toggle] = state(false);
  return running ? (
    <GlassButton
      className="pause"
      radius="capsule"
      aria-label={t("暂停动画", "Pause animation")}
      onClick={pause}
    >
      <Pause size={18} />
      {t("暂停", "Pause")}
    </GlassButton>
  ) : (
    <GlassSurface className="glass menu" floating radius={p.radius}>
      {open ? (
        <>
          <div className="hubhead">
            <h2>{t("画面设置", "Display settings")}</h2>
            <IconBtn
              label={t("返回菜单", "Back to menu")}
              as={X}
              onClick={() => toggle(false)}
            />
          </div>
          <Track
            label={t("画面亮度", "Brightness")}
            v={settings.brightness}
            set={(v) => set({ brightness: v })}
          />
          <Switch
            label={t("暖色夜览", "Night shift")}
            v={settings.night}
            set={(v) => set({ night: v })}
          />
          <button className="resume" onClick={() => toggle(false)}>
            {t("返回", "Back")}
          </button>
        </>
      ) : (
        <>
          <span className="kicker">LANTERN LAKE</span>
          <h2>{t("萤火湖", "Lantern Lake")}</h2>
          <p>
            {quiet
              ? t("减弱动态已开启", "Reduced motion on")
              : t("动画已暂停", "Animation paused")}
          </p>
          <button className="resume" disabled={quiet} onClick={pause}>
            <Play size={16} fill="currentColor" />
            {t("继续播放", "Resume")}
          </button>
          <button disabled={quiet} onClick={restart}>
            <RotateCcw size={16} />
            {t("重新开始", "Restart")}
          </button>
          <button onClick={() => toggle(true)}>
            <Settings2 size={16} />
            {t("画面设置", "Display settings")}
          </button>
        </>
      )}
    </GlassSurface>
  );
}
const initialHub = {
  wifi: true,
  blue: true,
  air: false,
  night: false,
  brightness: 80,
  volume: 45,
  focus: true,
};

const initialColors = [
  "#448aff",
  "#6fe7dc",
  "#ffe896",
  "#ff9468",
  "#fc719e",
  "#b995ff",
];
const href = (scene) => "#lab/glass/" + scene;
const savedKey = "ds.glass.presets.1",
  tempKey = "ds.glass.draft.1";
const read = (store, key, otherwise) => {
  try {
    return JSON.parse(window[store].getItem(key)) ?? otherwise;
  } catch {
    return otherwise;
  }
};
const store = (storage, key, value) => {
  try {
    window[storage].setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
function validate(item) {
  if (
    !item ||
    !scenes.some(([id]) => id === item.scene) ||
    !/^#[a-f0-9]{6}$/i.test(item.color) ||
    !modeList.includes(item.p?.kind)
  )
    return false;
  return (
    [preset, initialHub].every((base, i) =>
      Object.entries(base).every(([key, val]) => {
        const field = (i ? item.settings : item.p)?.[key];
        return (
          typeof val === typeof field &&
          (typeof field !== "number" ||
            (Number.isFinite(field) && field >= 0 && field <= 1000))
        );
      }),
    ) &&
    Number.isInteger(item.p.bg) &&
    item.p.bg <= 4
  );
}
function getSaved() {
  const list = read("localStorage", savedKey, []);
  return Array.isArray(list)
    ? list.filter((x) => validate(x) && typeof x.name === "string").slice(0, 30)
    : [];
}
function sample(id, p, settings, color, solid, publicOptions, t) {
  const element = [
    "<GlassSurface radius={" +
      p.radius +
      "} floating style={{padding: 24}}>\n      <h2>" +
      t("控制中心", "Control Center") +
      '</h2>\n      <GlassSlider aria-label="Brightness" max={100} defaultValue={' +
      settings.brightness +
      '} />\n      <GlassSwitch aria-label="Focus" defaultChecked={' +
      settings.focus +
      "} />\n    </GlassSurface>",
    '<GlassColorPicker aria-label="Color" defaultValue="' +
      color +
      '" onValueCommit={onCommit} size={225} />',
    '<GlassGroup style={{display:"flex",gap:4}} spacing={' +
      p.spacing +
      "}>\n      <GlassButton>Left</GlassButton><GlassButton>Right</GlassButton>\n    </GlassGroup>",
    "<GlassSurface radius={" +
      p.radius +
      "} floating style={{padding: 24}}>\n      <h2>" +
      t("萤火湖", "Lantern Lake") +
      "</h2><button onClick={onResume}>Resume</button>\n    </GlassSurface>",
  ][id];
  const sources = credits
    .map(
      (c) =>
        "// " + [c.author, c.site, c.reference, c.license, c.proof].join(" · "),
    )
    .join("\n");
  return (
    "// Design Studio · Liquid Glass / React 19\n" +
    sources +
    '\n// Register a live video or canvas with scene.addSource().\nimport { GlassScene, GlassButton, GlassGroup, GlassColorPicker, GlassSurface, GlassSlider, GlassSwitch } from "liquidui/react";\n\nexport function Preview({background, onCommit, onResume}) {\n  return <GlassScene {...' +
    JSON.stringify(publicOptions) +
    '} style={{minHeight:420, position:"relative", display:"grid", placeItems:"center"}}>\n    {background}\n    ' +
    (solid
      ? '<div style={{background:"#232737", color:"white", borderRadius:' +
        p.radius +
        ", padding:24}}>Solid</div>"
      : element) +
    "\n  </GlassScene>;\n}\n\n/*\n" +
    license +
    "\n" +
    specLicense +
    "\n*/\n"
  );
}
export default function LiquidGlass({
  active,
  gate,
  paused,
  slot,
  shelf,
  opening,
}) {
  const account = shelf?.store,
    draftKey = shelf?.owner ? tempKey + "." + shelf.owner : tempKey;
  const en = useEnglish(),
    t = useText();
  const [last] = state(() => {
    const handoff = read("sessionStorage", "ds-lab-return", null);
    if (
      !opening &&
      handoff?.route === location.hash &&
      handoff.expires > Date.now() &&
      validate(handoff.draft)
    )
      return handoff.draft;
    const d =
      opening?.kind === "glass"
        ? opening.payload
        : read("sessionStorage", draftKey, null);
    return validate(d) ? d : null;
  });
  const [p, setP] = state(last?.p || preset),
    [settings, hub] = state(last?.settings || initialHub),
    [playing, play] = state(false),
    [rewind, replay] = state(0);
  const [color, choose] = state(last?.color || initialColors[0]),
    [history, recents] = state(initialColors);
  const [user, upload] = state(""),
    [dialog, show] = state(""),
    [toast, notify] = state(""),
    [wide, expand] = state(false),
    [deviceSaved, updateSaved] = state(getSaved);
  const saved = account
    ? shelf.items
        .filter((r) => r.kind === "glass")
        .map((r) => ({ ...r.payload, id: r.id, name: r.title }))
    : deviceSaved;
  const sysQuiet = usePreference("reduced-motion"),
    sysSolid = usePreference("reduced-transparency");
  const quiet = p.reduced || sysQuiet,
    solid = p.kind === "solid" || sysSolid,
    noGlass = solid || !capable,
    plain = quiet || noGlass;
  const timer = ref(),
    picker = ref(),
    modal = ref(),
    engine = ref(),
    stage = ref(),
    capture = ref(),
    zoom = ref();
  const say = (x) => {
    notify(x);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(""), 2700);
  };
  effect(
    () => () => {
      clearTimeout(timer.current);
      capture.current?.abort();
    },
    [],
  );
  const set = (s) => hub((o) => ({ ...o, ...s }));
  const change = (k, v) => setP((o) => ({ ...o, [k]: v }));
  const isForest = active === "forest",
    isMerge = active === "merge",
    bg = user && p.bg === 5 ? user : photos[p.bg];
  const id = scenes.findIndex((s) => s[0] === active),
    title = scenes[id][en ? 2 : 1];
  const backgrounds = en
    ? ["Dusk pier", "Summit", "Cove", "Star field", "Test grid", "Local image"]
    : ["暮色长堤", "晨光雪山", "碧蓝海湾", "星空原野", "标定网格", "本地图片"];
  const snapshot = {
    p: { ...p, bg: p.bg === 5 ? 0 : p.bg },
    color,
    settings,
    scene: active,
  };
  effect(() => {
    try {
      sessionStorage.removeItem("ds-lab-return");
    } catch {}
    store("sessionStorage", draftKey, snapshot);
  }, [active, p, color, settings]);
  const signature = [p.bend, p.frost, p.shine, p.veil, solid, quiet].join("-");
  React.useInsertionEffect(() => {
    Object.assign(optics, { ...p, quiet, version: signature });
  }, [p, quiet, signature]);
  const report = useCallback(
    (r) => {
      if (r.counters["worker.present"]?.count && engine.current && !solid)
        engine.current.textContent = "WebGL2";
    },
    [solid],
  );
  effect(() => {
    if (noGlass) return;
    const el = engine.current;
    const check = () => {
      if (el)
        el.textContent = stage.current?.querySelector("[data-lg-entered]")
          ? "WebGL2"
          : "CSS";
    };
    const wait = setTimeout(check, 2200),
      observer = new MutationObserver(check);
    observer.observe(stage.current, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-lg-entered"],
    });
    return () => {
      clearTimeout(wait);
      observer.disconnect();
    };
  }, [active, noGlass]);
  const reset = () => {
    capture.current?.abort();
    setP(preset);
    upload("");
    hub(initialHub);
    choose(initialColors[0]);
    recents(initialColors);
    play(false);
    replay((x) => x + 1);
    say(t("已恢复初始参数", "Defaults restored"));
  };
  const commit = (v) =>
    recents((list) => [v, ...list.filter((x) => x !== v)].slice(0, 6));
  const copy = async (v) => {
    try {
      await navigator.clipboard.writeText(v);
      say(t("已复制", "Copied"));
    } catch {
      const text = document.createElement("textarea");
      text.value = v;
      (modal.current?.open ? modal.current : document.body).appendChild(text);
      text.select();
      const ok = document.execCommand("copy");
      text.remove();
      say(
        ok
          ? t("已复制", "Copied")
          : t("请手动选择内容或下载", "Please select text or download"),
      );
    }
  };
  const close = () => show("");
  effect(() => {
    const esc = (e) => {
      if (
        e.key === "Escape" &&
        !document.querySelector("dialog[open]") &&
        !paused
      ) {
        if (wide) expand(false);
        else if (isForest && !quiet) play((x) => !x);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [wide, isForest, quiet, paused]);
  effect(() => {
    play(false);
    close();
    expand(false);
  }, [active, quiet]);
  effect(() => {
    if (!dialog) return;
    const el = modal.current;
    el.showModal();
    return () => el.close();
  }, [!!dialog]);
  effect(() => {
    if (!wide) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    zoom.current?.focus();
    return () => {
      document.body.style.overflow = old;
    };
  }, [wide]);
  const instructions = [
    t(
      "网络、音量和专注模式仅作演示，亮度与夜览会改变画面。",
      "Preview network, volume and focus controls. Brightness and night shift affect this scene only.",
    ),
    t(
      "拖动色环，松手保存最近色。方向键微调，也可输入 HEX。",
      "Drag and release to save a color. Use arrow keys for fine control or enter a hex value.",
    ),
    t(
      "向右拖动水滴，松手观察回弹。降低阻尼比会增加弹跳。",
      "Drag the right droplet, then release. Lower damping increases the bounce.",
    ),
    t(
      "按 Esc 暂停或继续。画面设置可调节亮度和夜览。",
      "Press Esc to pause or resume. Adjust brightness and night shift in display settings.",
    ),
  ];
  const controls = (k, label, max, unit, step, min, disabled) => (
    <Track
      label={label}
      v={p[k]}
      set={(v) => change(k, v)}
      {...{ min, max, step, unit, disabled }}
    />
  );
  const publicOptions = {
    appearance: "dark",
    material: p.kind === "clear" ? "clear" : "regular",
    specular: p.specular && !quiet && !noGlass,
    tintAmount: p.veil / 100,
  };
  const exported = () =>
    dialog === "jsx"
      ? sample(id, p, settings, color, solid, publicOptions, t)
      : JSON.stringify(
          {
            ...p,
            color,
            scene: active,
            background: isForest ? "Lantern Lake" : backgrounds[p.bg],
            resolved: { solid, quiet },
            interfaceTheme: document.documentElement.dataset.theme,
            controls: settings,
            revisions: provenance,
            credits,
          },
          null,
          2,
        );
  async function deliver(download) {
    const value = exported(),
      name = "liquid-" + active + "." + dialog;
    close();
    modal.current.close();
    if (
      !(await gate(
        t("登录后复制或下载动效代码", "Sign in to copy or download"),
      ))
    )
      return;
    if (!download) return copy(value);
    const link = document.createElement("a"),
      u = URL.createObjectURL(
        new Blob([value], { type: "text/plain;charset=utf-8" }),
      );
    link.href = u;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(u), 1500);
  }
  function loadPicture(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(jpeg|png|avif|webp)$/.test(file.type) || file.size > 20e6)
      return say(
        t(
          "请选择不超过 20 MB 的 JPG、PNG、WebP 或 AVIF",
          "Choose JPG, PNG, WebP or AVIF up to 20 MB",
        ),
      );
    capture.current?.abort();
    const reader = (capture.current = new FileReader());
    const fail = () => say(t("图片读取失败", "Unable to load image"));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (capture.current === reader) {
          upload(reader.result);
          change("bg", 5);
        }
      };
      img.onerror = fail;
      img.src = reader.result;
    };
    reader.onerror = fail;
    reader.readAsDataURL(file);
  }
  function write(list) {
    if (!store("localStorage", savedKey, list)) {
      say(t("浏览器未允许保存", "Storage unavailable"));
      return false;
    }
    updateSaved(list);
    return true;
  }

  const playScene = playing && !quiet;

  return (
    <div
      className={
        "liquidStudio" + (wide ? " wide" : "") + (quiet ? " quiet" : "")
      }
    >
      {slot &&
        !wide &&
        createPortal(
          <div className="glassActions">
            <button
              onClick={() => {
                updateSaved(getSaved());
                show("save");
              }}
              title={t("保存或读取预设", "Save or load a preset")}
              aria-label={t("我的预设", "My presets")}
            >
              <Bookmark size={16} />
              <span>{t("我的预设", "My presets")}</span>
            </button>
            <button
              className="primary"
              onClick={() => show("json")}
              aria-label={t("导出代码", "Export code")}
            >
              <Code2 size={17} />
              <span>{t("导出代码", "Export code")}</span>
            </button>
          </div>,
          slot,
        )}
      <div className="glassWorkspace" role="main">
        <section className="preview">
          <div className="glassTabs">
            <div className="lensEntry">
              <h1 className="sceneHeading">{t("液态玻璃", "Liquid Glass")}</h1>
              <button onClick={() => show("lens")} aria-haspopup="dialog">
                <Blend size={15} />
                {t("折射对照", "Lens study")}
              </button>
            </div>
            <div
              className="sceneLinks"
              role="navigation"
              aria-label={t("实验场景", "Scenes")}
            >
              {scenes.map(([key, zh, eng, I]) => (
                <a
                  href={href(key)}
                  key={key}
                  aria-current={key === active ? "page" : undefined}
                >
                  <I size={16} />
                  {t(zh, eng)}
                </a>
              ))}
            </div>
          </div>
          <div
            className={
              "stage " +
              active +
              (solid ? " solid" : "") +
              (!capable ? " cssOnly" : "")
            }
            ref={stage}
            style={{
              "--r": p.radius + "px",
              "--tint": p.veil / 100,
              "--blur": (p.frost / 100) * 10 + "px",
              "--rim": p.shine / 100,
            }}
          >
            <GlassScene
              telemetry
              className="glassScene"
              platform="mac"
              adaptive={true}
              {...publicOptions}
            >
              <Bridge signature={signature} report={report} />
              {isForest ? (
                <Forest
                  running={playScene && !paused && !dialog}
                  rewind={rewind}
                />
              ) : p.bg === 4 ? (
                <div className="bg checkers" />
              ) : (
                <img className="bg" alt="" src={bg} />
              )}
              <div
                className="filter"
                style={{
                  background: settings.night
                    ? "rgba(162,64,8,.25)"
                    : "transparent",
                }}
              />
              <div
                className="filter"
                style={{
                  background:
                    "rgba(4,9,31," +
                    (1 - settings.brightness / 100) * 0.64 +
                    ")",
                }}
              />
              <div className="centered">
                {active === "center" ? (
                  <Hub {...{ p, settings, set, plain }} />
                ) : active === "color" ? (
                  <Wheel
                    {...{
                      color,
                      change: choose,
                      commit,
                      committed: history,
                      copy,
                      p,
                    }}
                  />
                ) : isMerge ? (
                  <Merge p={p} quiet={quiet || paused || !!dialog} />
                ) : (
                  <ForestMenu
                    p={p}
                    running={playScene}
                    pause={() => play(!playing)}
                    restart={() => {
                      replay((x) => x + 1);
                      play(true);
                    }}
                    {...{ quiet, settings, set }}
                  />
                )}
              </div>
            </GlassScene>
            <div className="monitor">
              <i />
              <span key={active + solid} ref={engine}>
                {solid ? t("实色", "Solid") : capable ? "GPU…" : "CSS"}
              </span>
            </div>
            <button
              className="ico"
              ref={zoom}
              aria-label={
                wide
                  ? t("退出大图", "Exit preview")
                  : t("放大预览", "Expand preview")
              }
              onClick={() => expand(!wide)}
            >
              {wide ? <Minimize size={17} /> : <Maximize size={17} />}
            </button>
          </div>
          <div className="below">
            {isForest ? (
              <div className="lakeTitle">
                <Gamepad2 size={19} />
                {t("萤火湖", "Lantern Lake")}{" "}
                <small>{t("实时绘制", "Live canvas")}</small>
              </div>
            ) : (
              <div className="thumbs">
                <span>{t("背景", "Backdrop")}</span>
                {backgrounds.slice(0, 5).map((b, i) => (
                  <button
                    title={b}
                    aria-label={b}
                    key={i}
                    aria-pressed={p.bg === i}
                    onClick={() => change("bg", i)}
                    className={i === 4 ? "checkers" : ""}
                    style={
                      photos[i]
                        ? { backgroundImage: "url(" + photos[i] + ")" }
                        : {}
                    }
                  />
                ))}
                <button
                  title={backgrounds[5]}
                  aria-label={backgrounds[5]}
                  aria-pressed={p.bg === 5}
                  onClick={() => picker.current.click()}
                  style={user ? { backgroundImage: "url(" + user + ")" } : {}}
                >
                  <Upload size={17} />
                </button>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  ref={picker}
                  hidden
                  onChange={loadPicture}
                />
              </div>
            )}
            <button
              className="what"
              aria-label={t("复制场景链接", "Copy scene link")}
              title={t(
                "只分享场景，不含个人图片或参数",
                "Scene only, without custom settings or files",
              )}
              onClick={() => copy(location.href.split("#")[0] + href(active))}
            >
              <Link2 size={17} />
              {t("分享场景", "Share scene")}
            </button>
          </div>
        </section>
        <aside>
          <div className="title">
            <h2>
              {isMerge ? t("融合参数", "Fusion") : t("材质参数", "Material")}
            </h2>
            <button onClick={reset}>
              <RotateCcw size={14} />
              {t("重置", "Reset")}
            </button>
          </div>
          <div
            className="seg"
            role="group"
            aria-label={t("材质类型", "Material type")}
          >
            {modeList.map((m, i) => (
              <button
                key={m}
                disabled={sysSolid}
                aria-pressed={solid ? m === "solid" : p.kind === m}
                onClick={() => change("kind", m)}
              >
                {
                  (en
                    ? ["Regular", "Clear", "Solid"]
                    : ["标准", "清透", "实色"])[i]
                }
              </button>
            ))}
          </div>
          {noGlass && (
            <small className="tip">
              {solid
                ? t("实色模式已关闭透明材质。", "Transparency is off.")
                : t("当前使用 CSS 近似材质。", "Using a CSS fallback.")}
            </small>
          )}
          {controls("veil", t("着色强度", "Tint"), 100, "%", 1, 0, solid)}
          {controls(
            "bend",
            t("边缘折射", "Refraction"),
            200,
            "%",
            5,
            0,
            noGlass,
          )}
          {controls("frost", t("磨砂强度", "Frost"), 200, "%", 5, 0, solid)}
          {controls(
            "shine",
            t("边缘高光", "Edge light"),
            200,
            "%",
            5,
            0,
            solid,
          )}
          {isMerge
            ? controls(
                "spacing",
                t("融合距离", "Merge distance"),
                32,
                " px",
                1,
                0,
                noGlass,
              )
            : controls("radius", t("圆角半径", "Radius"), 48, " px", 1, 8)}
          <hr />
          <div className="title">
            <h2>{t("交互反馈", "Interaction")}</h2>
            {!isMerge && (
              <a className="jump" href={href("merge")}>
                {t("调节弹簧", "Spring")}
                <ChevronRight size={14} />
              </a>
            )}
          </div>
          {isMerge && (
            <>
              {controls(
                "response",
                t("弹簧周期", "Response"),
                1000,
                " ms",
                10,
                180,
                quiet,
              )}
              {controls(
                "damping",
                t("阻尼比", "Damping"),
                130,
                "%",
                1,
                25,
                quiet,
              )}
            </>
          )}
          <Switch
            label={t("高光跟随", "Tracking highlights")}
            v={p.specular && !noGlass && !quiet}
            set={(v) => change("specular", v)}
            locked={noGlass || quiet}
          />
          <Switch
            label={t("减弱动态", "Reduce motion")}
            v={quiet}
            set={(v) => change("reduced", v)}
            locked={sysQuiet}
          />
          <div className="hint">
            <span>{instructions[id]}</span>
          </div>
          <div className="title glassHelp">
            <button onClick={() => show("help")}>
              <Info size={15} />
              {t("操作说明", "How to use")}
            </button>
            <button onClick={() => show("license")}>
              {t("来源与许可", "Credits")}
              <ArrowUpRight size={14} />
            </button>
          </div>
        </aside>
      </div>
      <dialog
        ref={modal}
        onCancel={close}
        aria-label={t("实验室工具", "Glass tools")}
      >
        <div className="title">
          <h2>
            {dialog === "lens"
              ? t("工具栏折射对照", "Toolbar refraction")
              : dialog === "help"
                ? t("操作说明", "How to use")
                : dialog === "license"
                  ? t("来源与许可", "Credits")
                  : dialog === "save"
                    ? t("我的预设", "My presets")
                    : t("导出当前配置", "Export settings")}
          </h2>
          <IconBtn label={t("关闭", "Close")} as={X} onClick={close} />
        </div>
        {dialog === "lens" ? (
          <section className="lensStudy">
            <iframe
              title={t("交互式工具栏", "Interactive toolbar")}
              src={
                import.meta.env.BASE_URL +
                "lab/lens.html?lang=" +
                (en ? "en" : "zh") +
                "&theme=" +
                (document.documentElement.dataset.theme === "light"
                  ? "light"
                  : "dark") +
                "&quiet=" +
                Number(quiet) +
                "&solid=" +
                Number(sysSolid)
              }
            />
            <p>
              {t(
                "拖动滑杆，看线条穿过镜片边缘时怎样弯曲。按住工具栏，留意三个操作怎样共用一块表面。",
                "Drag the slider and follow the grid at the edge. Press the toolbar to see how the three actions share a single surface.",
              )}
            </p>
            <details>
              <summary>{t("设计笔记与来源", "Design notes & sources")}</summary>
              <p>
                {t(
                  "先移除同级卡片底色，用间距和字阶分组。把折射留给可操作的前景，拖动时先更新数值，仅让材质回弹。",
                  "Group content with space and type. Reserve refraction for controls. Track input immediately and let only the surface settle.",
                )}
              </p>
              <p>
                {t(
                  "Douasa 的两篇文章与 Apple HIG 仅作设计参考。演示使用 Glass HQ 的 Web 库，非原生系统控件。",
                  "The articles and Apple HIG inform the study. It uses Glass HQ’s web library, not native controls.",
                )}
              </p>
              {[
                [
                  "Douasa · 中文原文",
                  "https://x.com/double_asa/status/2136793813272162596",
                ],
                [
                  "Douasa · Expanded article",
                  "https://x.com/double_asa/status/2137569493551296690",
                ],
                [
                  "Apple · HIG",
                  "https://developer.apple.com/design/human-interface-guidelines/materials",
                ],
                ["Glass HQ · Web", "https://glassapp.dev/liquid-glass"],
                [
                  "GitHub · 0.1.3",
                  "https://github.com/Glass-HQ/liquid-glass/tree/611e138bf58115d6ac7b9d7026aa0685ce7926f8",
                ],
                [
                  "Glass HQ · MIT",
                  import.meta.env.BASE_URL + "lab/glass-hq/LICENSE.txt",
                ],
              ].map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label} ↗
                </a>
              ))}
            </details>
          </section>
        ) : dialog === "help" ? (
          <div className="manual">
            {scenes.map(([k, z, e], i) => (
              <div key={k}>
                <h3>{t(z, e)}</h3>
                <p>{instructions[i]}</p>
              </div>
            ))}
            <p>
              {t(
                "用网格背景观察边缘折射。自选图片仅在当前页面中使用。",
                "Try the grid to inspect refraction. Custom images stay on this page.",
              )}
            </p>
          </div>
        ) : dialog === "license" ? (
          <>
            <p>
              {t(
                "界面与森林由 Design Studio 制作。四张照片仅用作场景背景，导出不含图片。",
                "UI and forest by Design Studio. The four photographs are backgrounds only and are excluded from exports.",
              )}
            </p>
            {credits.map((c) => (
              <div className="glassSource" key={c.author}>
                <b>{c.author}</b>
                <a href={c.reference} target="_blank" rel="noreferrer">
                  {t("参考", "Reference")}
                </a>
                <a href={c.site} target="_blank" rel="noreferrer">
                  {t("源站", "Site")}
                </a>
                <a href={c.proof} target="_blank" rel="noreferrer">
                  {c.license} ↗
                </a>
              </div>
            ))}
            <pre tabIndex={0}>{license + "\n" + specLicense}</pre>
          </>
        ) : dialog === "save" ? (
          <>
            <p>
              {account
                ? t(
                    "账号同步场景与参数，自选图片不会上传。",
                    "Scene and settings sync to your account. Custom images stay on this device.",
                  )
                : t(
                    "本浏览器最多保存 30 份。自选图片不会保存。",
                    "Up to 30 presets in this browser. Uploaded images stay private and are not saved.",
                  )}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const item = {
                  ...snapshot,
                  name:
                    e.currentTarget.elements.namedItem("label").value.trim() ||
                    title,
                };
                if (
                  account
                    ? account.add({
                        kind: "glass",
                        title: item.name,
                        payload: item,
                      })
                    : write(
                        [
                          item,
                          ...saved.filter((x) => x.name !== item.name),
                        ].slice(0, 30),
                      )
                ) {
                  close();
                  say(
                    account
                      ? t("已保存，等待同步", "Saved · sync queued")
                      : t("预设已保存", "Preset saved"),
                  );
                } else if (account)
                  say(t("保存失败，请检查本机存储", "Unable to store preset"));
              }}
            >
              <input
                name="label"
                aria-label={t("预设名称", "Preset name")}
                defaultValue={title + " · " + (saved.length + 1)}
                required
                maxLength={42}
              />
              <button className="primary">{t("保存", "Save")}</button>
            </form>
            {saved.map((item, i) => (
              <div key={i} className="glassPreset">
                <button
                  onClick={() => {
                    setP(item.p);
                    hub(item.settings);
                    choose(item.color);
                    commit(item.color);
                    location.hash = href(item.scene);
                    close();
                  }}
                >
                  {item.name}
                </button>
                <IconBtn
                  label={t("删除预设", "Delete preset") + " " + item.name}
                  as={Trash2}
                  onClick={() => {
                    if (!account) return write(saved.filter((x, j) => j !== i));
                    if (
                      confirm(
                        t(
                          "从所有同步设备删除此预设？",
                          "Delete this preset on all devices?",
                        ),
                      ) &&
                      !account.change(item.id, null, true)
                    )
                      say(t("保存失败", "Save failed"));
                  }}
                />
              </div>
            ))}
          </>
        ) : (
          dialog && (
            <>
              <div className="seg">
                <button
                  aria-pressed={dialog === "json"}
                  onClick={() => show("json")}
                >
                  {t("参数 JSON", "JSON")}
                </button>
                <button
                  aria-pressed={dialog === "jsx"}
                  onClick={() => show("jsx")}
                >
                  {t("React 示例", "React example")}
                </button>
              </div>
              <p>
                {dialog === "jsx"
                  ? t(
                      "示例使用 LiquidUI 公开接口。光学倍率和弹簧交互需配套实验室扩展。",
                      "The example uses the LiquidUI public API. Optical multipliers and spring gestures require lab extensions.",
                    )
                  : t(
                      "包含当前参数、版本和出处，不包含自选图片。",
                      "Includes settings, versions and credits. No image data.",
                    )}
              </p>
              <pre tabIndex={0}>{exported()}</pre>
              <div className="actions">
                <button onClick={() => deliver(false)}>
                  <Copy size={16} />
                  {t("复制", "Copy")}
                </button>
                <button className="primary" onClick={() => deliver(true)}>
                  <Download size={16} />
                  {t("下载文件", "Download")}
                </button>
              </div>
            </>
          )
        )}
        {dialog && toast && <p role="status">{toast}</p>}
      </dialog>
      <div role="status" className="glassToast" hidden={!toast || !!dialog}>
        {toast}
      </div>
    </div>
  );
}
