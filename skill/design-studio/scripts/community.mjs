import { parseArgs } from "node:util";
import { endpoint } from "./endpoint.mjs";
const { values } = parseArgs({
  options: Object.fromEntries(
    [
      "site",
      "q",
      "license",
      "creator",
      "id",
      "limit",
      "collection",
      "offset",
    ].map((k) => [k, { type: "string" }]),
  ),
});
const { site, id, ...search } = values;
const host = endpoint(site);
if (id && (!/^[A-Za-z0-9_.-]+$/.test(id) || id === "." || id === ".."))
  throw Error("无效作品 ID");
const path = id
  ? "/items/" + encodeURIComponent(id)
  : "/search?" + new URLSearchParams({ limit: "8", ...search });
const result = await fetch(host + "/v1" + path, {
  redirect: "error",
  signal: AbortSignal.timeout(15000),
});
if (!result.ok) throw Error("检索失败 HTTP " + result.status);
const data = await result.json();
console.log(JSON.stringify(data, null, 2));
