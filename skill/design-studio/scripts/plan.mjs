import { plan, draftRisks, lessonsFor } from "./advisor.mjs";
import { readFileSync } from "node:fs";
const [type, phase, ...brief] = process.argv.slice(2);
if (!type || type === "--help") {
  console.log(
    'node scripts/plan.mjs brand|system|shop|ai|ios discover|build|review "brief"\nnode scripts/plan.mjs --project design-studio.json [phase]',
  );
  process.exit(0);
}
const file = type === "--project";
const doc = file
  ? JSON.parse(readFileSync(phase, "utf8"))
  : { d: { type, brief: brief.join(" ") } };
const p = plan(doc.d, file ? brief[0] : phase);
const guides = JSON.parse(
  readFileSync(new URL("../references/sources.json", import.meta.url)),
);
console.log(
  JSON.stringify(
    {
      ...p,
      methods: p.methods.map((x) => ({
        ...x,
        source: guides.find((g) => g.key === x.key),
      })),
      risks: draftRisks(doc.d),
      lessons: lessonsFor(doc.d, doc.history),
    },
    null,
    2,
  ),
);
