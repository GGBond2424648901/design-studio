import sites from "../data/upstream.json" with { type: "json" };
// These records had a missing or malformed website in the imported directory.
// Keep the gallery permalink independent of the destination site.
const corrected = {
  "997cc6dc1e5e": "https://scroll.gallery/",
  "4a7f0277f7fe": "https://heronaiapp.com/",
  "35bad19ecb3f": "https://www.neonrated.com/",
  b46cabc4e89a: "https://www.coinsetters.io/",
};
function external(value) {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value)) return null;
  try {
    const u = new URL(value);
    return u.username ||
      u.password ||
      u.port ||
      !u.hostname.includes(".") ||
      /^(localhost|127\.|0\.|169\.254\.)/.test(u.hostname)
      ? null
      : u.href;
  } catch {
    return null;
  }
}
export function creditsFor(row) {
  if (row.credits) return row.credits;
  const reference = external(row.url) || external(row.source);
  if (!reference) {
    if (row.kind !== "原创项目") return null;
    return {
      reference: "http://127.0.0.1:4290/works/" + encodeURIComponent(row.id),
      site: "http://127.0.0.1:4290/",
      kind: "local",
      by: "Design Studio",
      label: "本站原创",
    };
  }
  const url = new URL(reference);
  const repo =
    url.hostname === "github.com"
      ? url.pathname.match(/^\/([^/]+\/[^/]+)/)?.[1]
      : null;
  const root = repo ? "https://github.com/" + repo : null;
  const key = repo?.toLowerCase();
  const upstream =
    external(row.website) ||
    corrected[row.ref] ||
    external(row.pageURL) ||
    sites[key];
  const site = upstream || root || url.origin + "/";
  const isRepo = !!(
    (row.name && row.commit && row.dir) ||
    row.collection === "repo"
  );
  const link =
    isRepo && root && /^[a-f0-9]{7,64}$/i.test(row.commit)
      ? root + "/tree/" + row.commit
      : reference;
  const kind = upstream
    ? row.site === "VoltAgent"
      ? "community"
      : "site"
    : root
      ? "repo"
      : "publisher";
  const by = row.period
    ? row.source
    : row.author ||
      row.site ||
      row.origin ||
      row.provider ||
      repo?.split("/")[0] ||
      url.hostname;
  return {
    reference: link,
    site,
    kind,
    by,
    repository: root || row.brand?.url || undefined,
    label: row.period
      ? "参考来源"
      : row.site
        ? "收录来源"
        : isRepo
          ? "项目维护者"
          : row.author
            ? "作者 / 来源"
            : "来源",
  };
}
export function creditText(row) {
  const c = creditsFor(row);
  return c
    ? [
        c.label + "　" + c.by,
        "参考链接　" + c.reference,
        "源站网址　" + c.site,
        ...(c.repository && c.site !== c.repository
          ? ["项目仓库　" + c.repository]
          : []),
      ]
    : [];
}
