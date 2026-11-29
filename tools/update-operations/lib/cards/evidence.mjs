import { fill } from "../template.mjs";

export function evidenceBody({ specPath, id, plane, upstream, rules, idKey }) {
  const evidence = rules.evidence;
  const values = { ...upstream, date: upstream.committed.slice(0, rules.datePrefixLength) };
  return [
    rules.headings[rules.evidenceCard][0],
    "",
    fill(evidence.spec, { spec: specPath, key: idKey, id, plane }),
    "",
    evidence.upstreamHeading,
    "",
    ...evidence.upstream.map((line) => fill(line, values)),
  ].join("\n");
}
