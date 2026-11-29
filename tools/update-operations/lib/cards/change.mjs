import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { readFrontMatter } from "./front-matter.mjs";
import { replaceSection } from "./sections.mjs";

export function changeSection({ provenance, differences, rules }) {
  const source = fill(rules.changeSource, { ...provenance, date: provenance.committed.slice(0, rules.datePrefixLength) });
  const lines = [fill(rules.changeIntro, { source }), ""];
  if (!differences.length) return [...lines, rules.changeNone].join("\n");
  return [...lines, rules.changeList, "", ...differences.map((path) => fill(rules.changePath, { path: path.replace(/^\./, "") }))].join("\n");
}

export function writeChangeSection({ written, file, section, rules }) {
  const text = written.read(file);
  const parsed = text === null ? null : readFrontMatter(text);
  if (!parsed) throw new Error(fill(diagnostics.missingCard, { file }));
  written.text(file, `${text.slice(0, text.length - parsed.body.length)}${replaceSection(parsed.body, rules.changeHeading, section)}`);
}
