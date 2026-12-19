// Offline manifest for a future S3-compatible CDN. No credentials and no upload.
import fs from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const parse = (n) =>
  JSON.parse(
    fs.readFileSync("data/" + n + ".json", "utf8").replace(/^\uFEFF/, ""),
  );
const rules = fs.existsSync("data/publish.json")
  ? parse("publish")
  : fs.existsSync("data/portable.json")
    ? parse("starter")
    : {};
const rows = [];
for (const [id, x] of Object.entries(rules)) {
  if (x.preview !== true) continue;
  assert(/^[a-z0-9_-]+$/i.test(id));
  for (const name of ["gallery/" + id + ".webp", "reels/" + id + ".mp4"]) {
    const file = "public/" + name;
    if (!fs.existsSync(file)) continue;
    assert(
      fs.lstatSync(file).isFile() &&
        fs
          .realpathSync(file)
          .startsWith(
            fs.realpathSync("public") +
              (process.platform === "win32" ? "\\" : "/"),
          ),
    );
    const bytes = fs.readFileSync(file);
    rows.push({
      key: name,
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      delivery: x.cdn === true ? "approved" : "hold",
    });
  }
}
console.log(JSON.stringify({ dryRun: true, files: rows }, null, 2));
