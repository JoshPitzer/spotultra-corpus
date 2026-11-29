import { documentationUrl } from "../sources/documentation.mjs";

export function planMoves(passages, config) {
  const units = new Map();
  for (const passage of passages) {
    if (passage.section !== config.documentation_section || passage.attribution.via !== config.vocabulary.via.heading) continue;
    if (![config.vocabulary.source.reference, config.vocabulary.source.documentation].includes(passage.attribution.kind)) continue;
    if (!units.has(passage.line)) units.set(passage.line, []);
    units.get(passage.line).push(passage);
  }
  return [...units.values()].map((group) => ({ group, target: target(group, config) })).filter((move) => move.target);
}

function target(group, config) {
  const { action, kind, source } = config.vocabulary;
  if (group.some((passage) => passage.kind === kind.code || blocking(passage, config))) return null;
  const matched = group.filter((passage) => [config.vocabulary.source.spec, config.vocabulary.source.documentation].includes(passage.verdict.source));
  if (matched.length === 0) return null;
  if (!matched.every((passage) => passage.action === (passage.verdict.source === source.spec ? action.attribute_spec : action.attribute_documentation))) return null;
  const [first] = matched;
  if (!matched.every(({ verdict }) => verdict.source === first.verdict.source && verdict.spec === first.verdict.spec && verdict.document === first.verdict.document)) return null;
  if (first.verdict.source === config.vocabulary.source.documentation && first.attribution.target === documentationUrl(first.verdict.document, config)) return null;
  return first.verdict.source === config.vocabulary.source.spec ? { kind: config.vocabulary.source.spec, path: first.verdict.spec } : { kind: config.vocabulary.source.documentation, path: first.verdict.document };
}

function blocking(passage, config) {
  const { action } = config.vocabulary;
  if (![action.none, action.attribute_spec, action.attribute_documentation].includes(passage.action)) return true;
  if (passage.kind === config.vocabulary.kind.quote) return ![config.vocabulary.source.spec, config.vocabulary.source.documentation].includes(passage.verdict.source);
  return passage.kind === config.vocabulary.kind.statement && [config.vocabulary.source.reference, config.vocabulary.source.unchecked].includes(passage.verdict.source);
}
