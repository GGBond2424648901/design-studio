import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
if (fs.existsSync(".env")) process.loadEnvFile();
const dest = path.resolve(
  process.argv[2] || "backups",
  new Date().toISOString().replaceAll(":", "-"),
);
fs.mkdirSync(path.dirname(dest), { recursive: true, mode: 0o700 });
fs.mkdirSync(dest, { mode: 0o700 });
for (const [key, file] of [
  ["IDENTITY", "accounts.sqlite"],
  ["STATE", "studio.sqlite"],
]) {
  const src = process.env["STUDIO_" + key + "_DB"] || "data/" + file;
  if (!fs.existsSync(src)) throw Error("Missing " + file);
  const db = new DatabaseSync(src, { readOnly: true });
  const copy = path.join(dest, file);
  try {
    db.prepare("VACUUM INTO ?").run(copy);
  } finally {
    db.close();
  }
  const check = new DatabaseSync(copy, { readOnly: true });
  if (check.prepare("PRAGMA integrity_check").get().integrity_check !== "ok")
    throw Error("Backup failed " + file);
  check.close();
}
console.log("Verified SQLite copies:", dest);
