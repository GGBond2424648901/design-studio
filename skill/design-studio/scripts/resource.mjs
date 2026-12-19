import { endpoint } from "./endpoint.mjs";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
const [op, id = "", file = "", dest] = process.argv.slice(2);
const root = endpoint() + "/v1",
  stem = root + "/items/" + encodeURIComponent(id);
if (
  !["search", "files", "read", "ai", "download", "zip", "md"].includes(op) ||
  (!id && op !== "search")
) {
  console.error(
    "resource.mjs search [词] [reference|style|repo|work] 或 files|read|ai|download|zip|md ID [文件名] [新文件路径]",
  );
  process.exit(2);
}
const url =
  op === "search"
    ? root + "/search?" + new URLSearchParams({ q: id, collection: file })
    : op === "files"
      ? stem
      : stem +
        "/" +
        (op === "read" ? "file" : op) +
        "?file=" +
        encodeURIComponent(file);
try {
  const res = await fetch(url, { redirect: "error" });
  if (res.status === 401)
    throw Error(
      "请登录后在工作台获取文件 " +
        endpoint() +
        "/#code=" +
        encodeURIComponent(id),
    );
  if (!res.ok) throw Error((await res.json()).error);
  if (["download", "zip", "md"].includes(op)) {
    const path = op === "zip" ? file : dest;
    if (!path) throw Error("请明确指定新的保存路径");
    await pipeline(res.body, createWriteStream(path, { flags: "wx" }));
    console.log(path);
  } else {
    const d = await res.json();
    console.log(op === "ai" ? d.text : JSON.stringify(d, null, 2));
  }
} catch (e) {
  console.error(
    e.cause?.code === "ECONNREFUSED"
      ? "请启动 Design Studio 本地 4293 服务"
      : e.message,
  );
  process.exitCode = 1;
}
