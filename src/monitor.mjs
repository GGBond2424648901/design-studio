// Only public source identifiers leave the client. A changed revision requires human review.
export async function checkSources(sources, get = fetch, includeFiles = false) {
  const pending = new Map();
  let limited = false;
  async function check(g) {
    const repo = g.repo;
    if (
      !repo &&
      (!includeFiles ||
        !/^https:\/\/uizze\.sh\/\.well-known\/skills\/[\w-]+\/SKILL\.md$/.test(
          g.reference,
        ))
    )
      return { state: "manual" };
    if (repo && !/^[\w.-]+\/[\w.-]+$/.test(repo)) return { state: "manual" };
    if (repo && limited) return { state: "unknown", reason: "limit" };
    const url = repo
      ? "https://api.github.com/repos/" + repo + "/commits/HEAD"
      : g.reference;
    if (!pending.has(url))
      pending.set(
        url,
        (async () => {
          const res = await get(url, {
            credentials: "omit",
            referrerPolicy: "no-referrer",
            cache: "no-store",
            signal: AbortSignal.timeout(10000),
          });
          if (repo && [403, 429].includes(res.status)) limited = true;
          if (!res.ok) throw Error(String(res.status));
          if (repo) {
            const { sha } = await res.json();
            if (!/^[0-9a-f]{40}$/.test(sha)) throw Error("response");
            return sha;
          }
          return Array.from(
            new Uint8Array(
              await crypto.subtle.digest("SHA-256", await res.arrayBuffer()),
            ),
            (x) => x.toString(16).padStart(2, "0"),
          ).join("");
        })(),
      );
    try {
      const head = await pending.get(url);
      return { state: head === g.rev ? "current" : "changed", head };
    } catch (e) {
      return {
        state: "unknown",
        reason: /^(403|429)$/.test(e.message) ? "limit" : "unavailable",
      };
    }
  }
  const queue = sources.entries(),
    rows = [];
  async function worker() {
    for (const [i, g] of queue)
      rows[i] = { key: g.key, pin: g.rev, ...(await check(g)) };
  }
  await Promise.all(Array.from({ length: 3 }, worker));
  return { time: Date.now(), rows };
}
