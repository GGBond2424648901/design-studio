export function classify(w) {
  const s = w.rights?.license || w.license || "";
  if (/未核实|待核实|unknown|未确认|不明|资料待查/.test(s) || !s)
    return "unknown";
  if (
    /限制|未提供|非开源|禁止|Commons Clause|仅社区|仅参考|商业条款|个人研究|原作版权|仅供|reserved|专有/i.test(
      s,
    )
  )
    return "limited";
  if (/^MIT($|\s*·)/i.test(s)) return "MIT";
  if (/^Apache[- ]2\.0/i.test(s)) return "Apache";
  if (/^(BSD|ISC|CC BY |GPL|AGPL|MPL)/i.test(s)) return "other";
  return "limited";
}
export const licenseGroups = {
  MIT: "MIT",
  Apache: "Apache 2.0",
  other: "其他明确许可",
  limited: "附加条件 / 限制",
  unknown: "许可待核实",
};
