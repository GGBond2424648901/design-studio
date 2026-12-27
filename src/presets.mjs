// Only simple numeric and boolean settings cross the storage boundary.
export const effects = {
  nav: ["导航滑块", "Navigation"],
  filter: ["作品筛选", "Gallery filters"],
  shine: ["按钮流光", "Button sheen"],
  save: ["收藏反馈", "Save feedback"],
  float: ["悬浮工具", "Floating tools"],
  search: ["搜索聚焦", "Search focus"],
  theme: ["日夜扩散", "Theme reveal"],
};
export const kinds = {
  studio: ["调试台", "Playground"],
  fx: ["官网交互", "Site UI"],
  glass: ["液态玻璃", "Liquid Glass"],
};
const numeric = (v, min, max) => Number.isFinite(v) && v >= min && v <= max;
const index = (v, n) => Number.isInteger(v) && numeric(v, 0, n);
function select(data, fields) {
  const out = {};
  for (const [k, bounds] of Object.entries(fields)) {
    const x = data?.[k];
    if (bounds === true ? typeof x !== "boolean" : !numeric(x, ...bounds))
      throw Error("invalid field");
    out[k] = x;
  }
  return out;
}
const extras = [
  {},
  { d: [20, 500] },
  { press: [1, 25] },
  { slide: [10, 100] },
  { zoom: [50, 98] },
  { slide: [10, 100] },
  { end: [10, 99999] },
  { rise: [0, 48] },
  {},
  { slide: [10, 100] },
  { travel: [10, 100] },
  { lift: [2, 24] },
];
export function cleanPayload(kind, x) {
  try {
    if (kind === "studio" && index(x.i, 11) && index(x.s, 4)) {
      const fields =
        x.i === 0
          ? { k: [60, 500], c: [6, 50], m: [0.5, 3], d: [20, 500] }
          : {
              ms: [80, 2400],
              ...extras[x.i],
              x1: [0, 1],
              y1: [-0.5, 1.5],
              x2: [0, 1],
              y2: [-0.5, 1.5],
            };
      return {
        i: x.i,
        s: x.s,
        p: select(x.p, fields),
        css: x.css === true,
        reduced: x.reduced === true,
      };
    }
    if (
      kind === "fx" &&
      typeof x.key === "string" &&
      Object.hasOwn(effects, x.key)
    ) {
      const fields = { time: [100, 950], quiet: true };
      if (x.key === "theme") fields.light = [75, 100];
      else {
        fields.gloss = [0, 75];
        fields.blur = [0, 24];
        if (["save", "shine", "float", "search"].includes(x.key))
          fields.rise = [0, 8];
        if (["nav", "filter", "search"].includes(x.key)) fields.lens = [5, 55];
      }
      const values = select(x.values, fields);
      if (
        Object.values(values).some(
          (v) => typeof v === "number" && !Number.isInteger(v),
        ) ||
        values.time % 10
      )
        return null;
      return { key: x.key, values };
    }
    if (
      kind === "glass" &&
      ["center", "color", "merge", "forest"].includes(x.scene) &&
      typeof x.color === "string" &&
      /^#[0-9a-f]{6}$/i.test(x.color) &&
      ["regular", "clear", "solid"].includes(x.p.kind) &&
      index(x.p.bg, 4)
    ) {
      const p = {
        kind: x.p.kind,
        ...select(x.p, {
          bg: [0, 4],
          veil: [0, 100],
          bend: [0, 200],
          frost: [0, 200],
          radius: [8, 48],
          shine: [0, 200],
          specular: true,
          damping: [25, 130],
          response: [180, 1000],
          spacing: [0, 32],
          reduced: true,
        }),
      };
      const settings = select(x.settings, {
        wifi: true,
        blue: true,
        air: true,
        night: true,
        brightness: [0, 100],
        volume: [0, 100],
        focus: true,
      });
      return { scene: x.scene, color: x.color, p, settings };
    }
  } catch {}
  return null;
}
export const titleOf = (s) =>
  typeof s === "string"
    ? Array.from(s.replace(/[\u0000-\u001f]|[\ud800-\udfff]/gu, " ").trim())
        .slice(0, 64)
        .join("")
    : "";
export function cleanRecord(r) {
  const title = titleOf(r?.title),
    payload = cleanPayload(r?.kind, r?.payload);
  return title && payload ? { kind: r.kind, title, payload } : null;
}
export function legacy(storage) {
  const rows = [];
  function read(k) {
    try {
      return JSON.parse(storage.getItem(k));
    } catch {
      return null;
    }
  }
  function add(kind, title, payload) {
    const item = cleanRecord({ kind, title, payload });
    if (item) rows.push({ ...item, id: "local-" + rows.length });
  }
  for (const [kind, k] of [
    ["studio", "mp-v1"],
    ["glass", "ds.glass.presets.1"],
  ]) {
    const list = read(k);
    if (Array.isArray(list))
      for (const value of list) add(kind, value?.name, value);
  }
  for (const [key, [name]] of Object.entries(effects))
    add("fx", name, { key, values: read("ds.fx4." + key) });
  return rows;
}
export const destination = (r) =>
  r.kind === "glass"
    ? "#lab/glass/" + r.payload.scene
    : r.kind === "fx"
      ? "#lab/interactions/" + r.payload.key
      : "#lab";
export const packPresets = (rows) => ({
  format: "design-studio-presets/1",
  items: rows.map(cleanRecord).filter(Boolean),
});
const uuid = () => crypto.randomUUID();
const validId = (id) =>
  typeof id === "string" &&
  /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id);
function normalize(row) {
  const item = cleanRecord(row);
  if (!item || !validId(row.id) || !validId(row.version)) return null;
  return {
    ...item,
    id: row.id,
    version: row.version,
    updated_at: row.updated_at,
  };
}
export const signature = (r) => JSON.stringify(cleanRecord(r));
const order = (a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at);
const fields = "id,kind,title,payload,version,updated_at";
function result(r) {
  if (r.error) throw r.error;
  return r.data;
}

// A user owns a cache and a durable queue. A queued operation never carries credentials.
export function presetStore(client, uid, storage) {
  const prefix = "ds.presets.1." + uid,
    queueKey = prefix + ".outbox";
  const listeners = new Set();
  let snapshot,
    working = false,
    active = false,
    again = false,
    notice = "",
    failed = false,
    volatile = false;
  const read = (k) => {
    try {
      const a = JSON.parse(storage.getItem(k));
      return Array.isArray(a) ? a : [];
    } catch {
      return [];
    }
  };
  const write = (k, v) => {
    try {
      storage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  };
  let rows = read(prefix).map(normalize).filter(Boolean);
  const pending = () =>
    read(queueKey)
      .map((op) => ({ ...op, row: normalize(op?.row) }))
      .filter((op) => op.row && (!op.base || validId(op.base)));
  function publish() {
    const ops = pending(),
      data = new Map(rows.map((r) => [r.id, r]));
    for (const op of ops) {
      if (op.remove) data.delete(op.row.id);
      else data.set(op.row.id, { ...normalize(op.row), pending: true });
    }
    snapshot = {
      items: [...data.values()].sort(order),
      pending: ops.length,
      working,
      failed,
      notice,
      volatile,
    };
    for (const fn of listeners) fn();
  }
  publish();
  function enqueue(entries) {
    if (!active) return false;
    const ops = pending();
    for (const { item, current, remove = false } of entries) {
      const clean = cleanRecord(item);
      if (!clean) return false;
      const row = {
        ...clean,
        id: current?.id || uuid(),
        version: uuid(),
        updated_at: new Date().toISOString(),
      };
      ops.push({ base: current?.version || null, row, remove });
    }
    if (!write(queueKey, ops)) {
      volatile = true;
      publish();
      return false;
    }
    volatile = false;
    publish();
    sync();
    return true;
  }
  function add(item) {
    return enqueue([{ item }]);
  }
  function change(id, title, remove = false, original) {
    const current =
      original?.id === id ? original : snapshot.items.find((r) => r.id === id);
    return (
      !!current &&
      enqueue([
        {
          item: { ...current, title: title ?? current.title },
          current,
          remove,
        },
      ])
    );
  }
  function importItems(items) {
    const seen = new Set(snapshot.items.map(signature)),
      entries = [];
    for (const row of items) {
      const item = cleanRecord(row);
      if (!item || seen.has(signature(item))) continue;
      seen.add(signature(item));
      entries.push({ item });
    }
    return !entries.length ? 0 : enqueue(entries) ? entries.length : -1;
  }
  const table = () => client.from("studio_presets");
  async function pull() {
    const data = [];
    for (let start = 0; ; start += 250) {
      const page = result(
        await table()
          .select(fields)
          .eq("user_id", uid)
          .order("id")
          .range(start, start + 249),
      );
      data.push(...page.map(normalize).filter(Boolean));
      if (!active || page.length < 250) break;
    }
    return data;
  }
  async function insert(item) {
    const data = await table()
      .insert({
        user_id: uid,
        id: item.id,
        ...cleanRecord(item),
        version: item.version,
      })
      .select(fields);
    // A lost response can leave a committed insert in the outbox.
    if (data.error?.code === "23505") {
      const existing = result(
        await table().select(fields).eq("user_id", uid).eq("id", item.id),
      );
      if (existing[0]) return existing[0];
    }
    const saved = normalize(result(data)[0]);
    if (!saved) throw Error("missing preset confirmation");
    return saved;
  }
  async function process() {
    if (!active) return;
    const remote = await pull();
    if (!active) return;
    const latest = new Map(remote.map((r) => [r.id, r]));
    const ops = pending();
    for (const { row, base, remove } of ops) {
      if (!active) return;
      const old = latest.get(row.id);
      let next = old;
      if (!base) {
        if (!old) next = await insert(row);
      } else if (old?.version !== row.version) {
        if (old?.version === base) {
          const cmd = remove
            ? table().delete()
            : table().update({
                title: row.title,
                payload: row.payload,
                version: row.version,
              });
          next = result(
            await cmd
              .eq("user_id", uid)
              .eq("id", row.id)
              .eq("version", base)
              .select(fields),
          )[0];
        }
        if (old?.version !== base || (!next && !remove)) {
          // Never overwrite a newer edit, or delete a preset that changed on another device.
          if (!remove) {
            const copy = {
              ...row,
              id: row.version,
              title: titleOf(row.title.slice(0, 54) + " · Copy"),
            };
            const saved = await insert(copy);
            latest.set(saved.id, saved);
            notice = "copy";
          } else if (old) notice = "changed";
        } else if (remove && !next) {
          notice = "changed";
        }
      }
      if (!active) return;
      if (remove && next?.version === base) latest.delete(row.id);
      else if (next) latest.set(row.id, next);
      rows = [...latest.values()].map(normalize).filter(Boolean);
      volatile = !write(prefix, rows);
      if (
        !write(
          queueKey,
          pending().filter((x) => x.row.version !== row.version),
        )
      )
        throw Error("storage");
      publish();
    }
    if (!active) return;
    rows = ops.length ? await pull() : remote;
    if (active) volatile = !write(prefix, rows);
  }
  async function sync() {
    if (!active) return;
    if (working) {
      again = true;
      return;
    }
    working = true;
    publish();
    try {
      if (globalThis.navigator?.locks)
        await navigator.locks.request(prefix, process);
      else await process();
      failed = false;
    } catch {
      failed = true;
    } finally {
      working = false;
      publish();
      if (again && active) {
        again = false;
        sync();
      }
    }
  }
  return {
    getSnapshot: () => snapshot,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    start() {
      active = true;
      sync();
    },
    stop() {
      active = false;
    },
    sync,
    add,
    importItems,
    change,
    refreshCache(k) {
      if (!working && (k === prefix || k === queueKey)) {
        rows = read(prefix).map(normalize).filter(Boolean);
        publish();
      }
    },
    dismiss() {
      notice = "";
      publish();
    },
  };
}
