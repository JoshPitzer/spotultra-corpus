import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { readFrontMatter } from "./front-matter.mjs";

export function rewriteCard(written, file, transform) {
  const text = written.read(file);
  const parsed = text === null ? null : readFrontMatter(text);
  if (!parsed) throw new Error(fill(diagnostics.missingCard, { file }));
  written.text(file, `${text.slice(0, text.length - parsed.body.length)}${transform(parsed.body, parsed.values)}`);
}
