import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import {
  cleanRecord,
  legacy,
  packPresets,
  presetStore,
} from "../src/presets.mjs";

const defaults = runInNewContext(
  readFileSync(new URL("../public/lab/model.js", import.meta.url), "utf8") +
    "\ndefaults",
);
for (let i = 0; i < 12; i++)
  for (let s = 0; s < 5; s++)
    assert(
      cleanRecord({
        kind: "studio",
        title: "Test",
        payload: { i, s, p: defaults(i, s) },
      }),
      i + "/" + s,
    );
const mem = () => {
  const map = new Map();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  };
};
const storage = mem(),
  other = mem();
storage.setItem(
  "mp-v1",
  JSON.stringify([{ name: "A", i: 0, s: 0, p: defaults(0, 0) }]),
);
storage.setItem(
  "ds.fx4.theme",
  JSON.stringify({ quiet: true, light: 88, time: 480, extra: "private" }),
);
storage.setItem("ds.glass.presets.1", "bad json");
const items = legacy(storage);
assert.equal(items.length, 2);
assert(!JSON.stringify(packPresets(items)).includes("private"));
assert(
  !cleanRecord({
    title: "bad",
    kind: "fx",
    payload: { key: "theme", values: { quiet: false, time: 0, light: 77 } },
  }),
);
const remote = new Map();
let offline = false,
  drop = false;
const client = {
  from(table) {
    assert.equal(table, "studio_presets");
    const filters = [];
    let verb = "read",
      body;
    return {
      select() {
        return this;
      },
      order() {
        return this;
      },
      range() {
        return this;
      },
      eq(k, v) {
        filters.push((x) => x[k] === v);
        return this;
      },
      insert(x) {
        verb = "add";
        body = x;
        return this;
      },
      update(x) {
        verb = "edit";
        body = x;
        return this;
      },
      delete() {
        verb = "remove";
        return this;
      },
      then(ok, bad) {
        if (offline) return bad(Error("offline"));
        let data = [...remote.values()].filter((x) =>
          filters.every((f) => f(x)),
        );
        if (verb === "add") {
          if (remote.has(body.id)) return ok({ error: { code: "23505" } });
          const row = { ...body, updated_at: new Date().toISOString() };
          remote.set(row.id, row);
          data = [row];
          if (drop) {
            drop = false;
            return bad(Error("lost response"));
          }
        }
        if (verb === "edit")
          data = data.map((x) => {
            const row = { ...x, ...body };
            remote.set(x.id, row);
            return row;
          });
        if (verb === "remove") for (const x of data) remote.delete(x.id);
        ok({ data: structuredClone(data) });
      },
    };
  },
};
async function settle(store) {
  for (let i = 0; i < 150 && store.getSnapshot().working; i++)
    await new Promise((r) => setTimeout(r, 4));
  assert.equal(store.getSnapshot().working, false);
  return store.getSnapshot();
}
let a = presetStore(client, "one", storage);
a.start();
await settle(a);
assert.equal(remote.size, 0);
offline = true;
assert.equal(a.importItems([...items, ...items]), 2);
assert.equal((await settle(a)).pending, 2);
a.stop();
assert.equal(presetStore(client, "two", storage).getSnapshot().items.length, 0);
a = presetStore(client, "one", storage);
assert.equal(a.getSnapshot().items.length, 2);
offline = false;
drop = true;
a.start();
assert.equal((await settle(a)).failed, true);
assert.equal(remote.size, 1);
await a.sync();
assert.equal(a.getSnapshot().pending, 0);
assert.equal(remote.size, 2);
assert.equal(a.importItems(items), 0);
const b = presetStore(client, "one", other);
b.start();
await settle(b);
const [first, second] = b.getSnapshot().items;
a.change(first.id, "New");
await settle(a);
b.change(first.id, "Conflict");
await settle(b);
assert.equal(remote.size, 3);
assert.equal(remote.get(first.id).title, "New");
assert.equal(b.getSnapshot().notice, "copy");
a.change(second.id, "Keep");
await settle(a);
b.change(second.id, null, true);
await settle(b);
assert.equal(remote.get(second.id).title, "Keep");
assert.equal(b.getSnapshot().notice, "changed");
b.change(second.id, null, true);
await settle(b);
await a.sync();
assert.equal(a.getSnapshot().items.length, 2);
assert.deepEqual(legacy(storage), items);
a.stop();
b.stop();
console.log(
  "PASS presets: all 60 defaults, migration, isolation, offline retry, replay, conflicts and delete",
);
