import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fragments, sentences } from "../text/fragments.mjs";

export function authorityPassages(root, operation, config) {
  const file = `${operation.plane}/${operation.id}/${config.execution_identity_file}`;
  const full = path.join(root, file);
  if (!existsSync(full)) return [];
  const document = JSON.parse(readFileSync(full, "utf8"));
  return (document.authority ?? []).map((entry, position) => ({
    file,
    card: config.execution_identity_file,
    line: null,
    entry: position,
    section: null,
    heading: null,
    attribution: sourceAttribution(entry.source, config),
    kind: config.vocabulary.kind.authority,
    text: entry.statement,
    parts: fragments(entry.statement, config.patterns),
    sentences: sentences(entry.statement, config.patterns),
  }));
}

function sourceAttribution(source, config) {
  const { patterns } = config;
  if (patterns.specSource.test(source)) return { kind: config.vocabulary.source.spec, target: source, via: config.vocabulary.via.source };
  const documentation = patterns.documentationSource.exec(source);
  if (documentation) return { kind: config.vocabulary.source.documentation, target: documentation[1], via: config.vocabulary.via.source };
  return { kind: config.vocabulary.source.other, target: source, via: config.vocabulary.via.source };
}
