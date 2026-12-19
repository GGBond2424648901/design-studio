import { origin, shared } from "./auth.mjs";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
let config = fileURLToPath(new URL("../data/publish.json", import.meta.url));
if (!fs.existsSync(config))
  config = fileURLToPath(new URL("../data/starter.json", import.meta.url));
const approved = fs.existsSync(config)
  ? JSON.parse(fs.readFileSync(config, "utf8").replace(/^\uFEFF/, ""))
  : {};
const preview = process.env.STUDIO_PREVIEW_ORIGIN,
  vault = process.env.STUDIO_VAULT_ORIGIN;
if (
  shared &&
  (!preview ||
    !vault ||
    preview === vault ||
    ![preview, vault].every(
      (x) =>
        new URL(x).protocol === "https:" &&
        new URL(x).origin === x &&
        x !== origin,
    ))
)
  throw Error("Set separate HTTPS origins for preview and vault");
export const canExport = (w) =>
  w.community
    ? w.approvedCode === true
    : !shared || approved[w.id]?.download === true;
export const canPreview = (id) => !shared || approved[id]?.preview === true;
// Explicitly list public preview files. Never publish the entire local cache.
const assets = new Set(
  Object.values(approved).flatMap((row) =>
    row.preview === true && Array.isArray(row.assets) ? row.assets : [],
  ),
);
export const canServeAsset = (service, pathname) =>
  !shared || assets.has(service + ":" + pathname);
const privateFields = new Set([
  "local",
  "sourceRoot",
  "dir",
  "archive",
  "implementation",
  "licensePath",
  "entry",
  "paths",
  "seedPath",
]);
export function publicData(value) {
  return JSON.parse(
    JSON.stringify(value, (k, v) => {
      if (privateFields.has(k)) return undefined;
      if (k === "text" || k === "html") return v;
      if (
        (k === "design" || k === "markup" || k === "related") &&
        typeof v === "string"
      )
        return !!v;
      if (typeof v === "string") {
        if (/^[A-Z]:[\\/]/i.test(v)) return undefined;
        if (v.startsWith("http://127.0.0.1:4293/v1"))
          return origin + v.slice("http://127.0.0.1:4293".length);
        if (shared)
          return v
            .replaceAll("http://127.0.0.1:4290", origin)
            .replaceAll("http://127.0.0.1:4291", preview)
            .replaceAll("http://127.0.0.1:4292", vault);
      }
      return v;
    }),
  );
}
