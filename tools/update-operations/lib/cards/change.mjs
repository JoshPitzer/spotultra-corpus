import { fill } from "../template.mjs";
import { rewriteCard } from "./rewrite.mjs";
import { replaceSection } from "./sections.mjs";

export function changeSection({ provenance, differences, rules }) {
  const source = fill(rules.changeSource, { ...provenance, date: provenance.committed.slice(0, rules.datePrefixLength) });
  const lines = [fill(rules.changeIntro, { source }), ""];
  if (!differences.length) return [...lines, rules.changeNone].join("\n");
  return [...lines, rules.changeList, "", ...differences.map((path) => fill(rules.changePath, { path: path.replace(/^\./, "") }))].join("\n");
}

export function writeChangeSection({ written, file, section, rules }) {
  rewriteCard(written, file, (body) => replaceSection(body, rules.changeHeading, section));
}
