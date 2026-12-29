import {validBrands} from "./brands.mjs";
import { archive, canonical, types, layouts } from "./design9.mjs";
const object = (x) => x && typeof x === "object" && !Array.isArray(x);
export function validDocument(value, themes) {
  function valid(d) {
    return (
      object(d) && validBrands(d.brands) &&
      Object.hasOwn(types, d.type) &&
      Object.hasOwn(layouts, d.layout) &&
      themes.some((t) => t.slug === d.theme) &&
      ["brief", "direction", "target", "memo", "name"].every(
        (k) => typeof d[k] === "string",
      ) &&
      (d.cta === undefined || (typeof d.cta==="string" && d.cta.length<=32)) &&
      (d.concept === undefined || ["story","scene","task"].includes(d.concept)) &&
      (d.picks===undefined || (object(d.picks) && Object.entries(d.picks).every(([id,pins])=>["story","scene","task"].includes(id) && Array.isArray(pins) && pins.length<=4 && new Set(pins).size===pins.length && pins.every(url=>typeof url==="string"&&url.startsWith("https://")&&url.length<=512)))) &&
      Array.isArray(d.refs) &&
      d.refs.length <= 9 &&
      d.refs.every((id) => typeof id === "string") &&
      new Set(d.refs).size === d.refs.length &&
      Array.isArray(d.rules) &&
      d.rules.every(Number.isInteger) &&
      (d.phase === undefined ||
        ["discover", "build", "review"].includes(d.phase)) &&
      (d.lessons === undefined ||
        (Array.isArray(d.lessons) &&
          d.lessons.length <= 100 &&
          d.lessons.every(
            (x) =>
              object(x) &&
              Number.isSafeInteger(x.time) &&
              [x.id, x.problem, x.fix, x.result].every(
                (v) => typeof v === "string" && v.length <= 480,
              ),
          ) &&
          new Set(d.lessons.map((x) => x.id)).size === d.lessons.length)) &&
      object(d.notes) &&
      Object.values(d.notes).every((s) => typeof s === "string") &&
      object(d.answers) &&
      Object.values(d.answers).every(
        (a) =>
          object(a) &&
          [a.status, a.note].every(
            (v) => v === undefined || typeof v === "string",
          ),
      ) &&
      object(d.ratings) &&
      Object.values(d.ratings).every(Number.isFinite)
    );
  }
  return (
    object(value) &&
    valid(value.d) &&
    Array.isArray(value.history) &&
    value.history.every(
      (h) => object(h) && Number.isSafeInteger(h.time) && valid(h.d),
    )
  );
}
const baseOf = (doc) => ({ d: doc.d, times: doc.history.map((h) => h.time) });
// Snapshots are immutable. Only versions that existed at the common base can have been deleted.
export function reconcile(local, remote, base) {
  const before = new Set(base?.times),
    mine = new Set(local.history.map((h) => h.time)),
    theirs = new Set(remote.history.map((h) => h.time));
  const merged = [],
    keys = new Set(),
    used = new Set();
  for (const h of [...remote.history, ...local.history]) {
    if (before.has(h.time) && (!mine.has(h.time) || !theirs.has(h.time)))
      continue;
    const key = canonical(h.d);
    if (keys.has(key)) continue;
    let time = h.time;
    while (used.has(time)) time++;
    used.add(time);
    keys.add(key);
    merged.push({ ...h, time });
  }
  merged.sort((a, b) => b.time - a.time);
  const from = canonical(base?.d),
    here = canonical(local.d),
    there = canonical(remote.d);
  const conflict = here !== there && from !== here && from !== there;
  return {
    doc: {
      d: here === from ? remote.d : local.d,
      history: conflict ? archive(merged, remote.d) : merged,
    },
    conflict,
  };
}
export function remoteAdapter(db, uid) {
  const table = () => db.from("studio_workspaces");
  const read = async (fields) => {
    const { data, error } = await table()
      .select(fields)
      .eq("user_id", uid)
      .abortSignal(AbortSignal.timeout(14000))
      .maybeSingle();
    if (error) throw error;
    return data;
  };
  return {
    async get(last) {
      if (last) {
        const head = await read("revision");
        if (head?.revision === last) return head;
        if (!head) return null;
      }
      return read("revision,payload,updated_at");
    },
    async put(doc, rev) {
      const op = rev
        ? table()
            .update({ payload: doc })
            .eq("user_id", uid)
            .eq("revision", rev)
        : table().insert({ user_id: uid, payload: doc });
      const { data, error } = await op
        .select("revision,updated_at")
        .abortSignal(AbortSignal.timeout(14000))
        .maybeSingle();
      if (error?.code === "23505") return null;
      if (error) throw error;
      return data;
    },
  };
}
export function createWorkspace({ key, empty, themes, remote, storage }) {
  let cache,
    storageError = false;
  try {
    cache = JSON.parse(storage.getItem(key));
  } catch {
    storageError = true;
  }
  const old = validDocument(cache, themes);
  let doc = old ? { d: cache.d, history: cache.history } : empty;
  let revision = cache?._cloud?.revision || 0,
    base = cache?._cloud?.base || null,
    dirty = !!(remote && old && (cache._cloud?.dirty ?? true));
  let last = cache?._cloud?.last || null,
    phase = remote ? "reading" : "local",
    conflict = false;
  let timer,
    poll,
    busy = false,
    again = false,
    online = true,
    enabled = true;
  const listeners = new Set();
  const snapshot = () => ({ doc, phase, last, storageError, conflict, dirty });
  let view = snapshot();
  function emit() {
    view = snapshot();
    listeners.forEach((f) => f());
  }
  function persist() {
    try {
      storage.setItem(
        key,
        JSON.stringify({
          ...doc,
          ...(remote
            ? { _cloud: { revision, dirty, last, base: dirty ? base : null } }
            : {}),
        }),
      );
      storageError = false;
    } catch {
      storageError = true;
    }
    emit();
    return !storageError;
  }
  if (!dirty) base = baseOf(doc);
  // Never treat a new browser's untouched sample board as a competing draft.
  function schedule(delay = 700) {
    clearTimeout(timer);
    if (remote && enabled) timer = setTimeout(sync, delay);
  }
  function write(next) {
    doc = next;
    if (remote) {
      dirty = true;
      phase = online ? "queued" : "offline";
      schedule();
    }
    return persist();
  }
  async function sync(manual = false) {
    if (!remote || !enabled) return;
    clearTimeout(timer);
    if (!online) {
      phase = "offline";
      emit();
      return;
    }
    if (busy) {
      again = true;
      return;
    }
    busy = true;
    again = false;
    if (manual || dirty || phase !== "synced") {
      phase = dirty ? "sending" : "reading";
      emit();
    }
    try {
      for (let tryNo = 0; tryNo < 4; tryNo++) {
        const row = await remote.get(revision);
        if (!enabled) return;
        if (row && row.revision !== revision) {
          if (!validDocument(row.payload, themes)) {
            phase = "invalid";
            emit();
            return;
          }
          if (dirty) {
            const result = reconcile(doc, row.payload, base);
            doc = result.doc;
            conflict = conflict || result.conflict;
            dirty = canonical(doc) !== canonical(row.payload);
          } else doc = row.payload;
          base = baseOf(row.payload);
          revision = row.revision;
          last = row.updated_at;
          persist();
        } else if (!row && revision) {
          // The remote row was removed. Do not silently recreate it from a stale cache.
          phase = "invalid";
          emit();
          return;
        }
        if (!dirty) {
          phase = "synced";
          emit();
          return;
        }
        const sent = doc,
          result = await remote.put(sent, revision);
        if (!enabled) return;
        if (!result) continue;
        revision = result.revision;
        last = result.updated_at;
        base = baseOf(sent);
        dirty = doc !== sent;
        phase = dirty ? "queued" : "synced";
        persist();
        if (dirty) schedule();
        return;
      }
      phase = "retry";
      emit();
    } catch (error) {
      phase = !online ? "offline" : error?.code === "23514" ? "large" : "retry";
      emit();
    } finally {
      busy = false;
      if (again && enabled) schedule(50);
    }
  }
  function subscribe(f) {
    listeners.add(f);
    return () => listeners.delete(f);
  }
  function start(win) {
    if (!remote) return;
    const refresh = () => {
      online = win.navigator.onLine !== false;
      sync();
    };
    const visibility = () => {
      if (!win.document.hidden || dirty) refresh();
    };
    refresh();
    poll = setInterval(() => {
      if (
        !win.document.hidden &&
        !busy &&
        phase !== "invalid" &&
        phase !== "large"
      )
        refresh();
    }, 20000);
    win.addEventListener("online", refresh);
    win.addEventListener("offline", refresh);
    win.addEventListener("focus", refresh);
    win.document.addEventListener("visibilitychange", visibility);
    return () => {
      clearInterval(poll);
      win.removeEventListener("online", refresh);
      win.removeEventListener("offline", refresh);
      win.removeEventListener("focus", refresh);
      win.document.removeEventListener("visibilitychange", visibility);
      if (dirty) sync();
    };
  }
  return {
    subscribe,
    getSnapshot: () => view,
    start,
    write,
    sync,
    ack: () => {
      conflict = false;
      emit();
    },
    stop: () => {
      enabled = false;
      clearTimeout(timer);
      clearInterval(poll);
    },
  };
}
