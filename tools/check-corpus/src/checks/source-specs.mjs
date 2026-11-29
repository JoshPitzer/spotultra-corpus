import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations, sourceOf } from "../corpus/inventory.mjs";
import { fieldOf, findKey, isRecord } from "../corpus/json-values.mjs";
import { annotates, sourceAnnotations } from "../corpus/source-operations.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";

export const sourceSpecsCheck = { name: checkNames.sourceSpecs, run };

const labelOf = (plane, id) => `${shown(plane)} ${shown(id)}`;

function run(corpus) {
  const invalid = corpus.sources
    .files()
    .filter((file) => file.endsWith(".json") && corpus.sources.isInvalidJson(file))
    .map((file) => failure("source_spec_invalid", file, say("json_invalid")));
  const annotations = sourceAnnotations(corpus);
  return [...invalid, ...repeatedFailures(annotations), ...missingFailures(corpus, annotations), ...unresolvedFailures(corpus)];
}

function unresolvedFailures(corpus) {
  const { reference_key: referenceKey, definition_reference: definitionReference, definitions_key: definitionsKey } = corpus.config.sources;
  const pattern = new RegExp(definitionReference);
  return corpus.sources
    .files()
    .filter((file) => file.endsWith(".json") && !corpus.sources.isInvalidJson(file))
    .flatMap((file) => {
      const document = corpus.sources.json(file);
      const definitions = fieldOf(document, definitionsKey);
      const unresolved = new Set();
      for (const { value } of findKey(document, referenceKey)) {
        const name = typeof value === "string" ? pattern.exec(value)?.[1] : undefined;
        if (name !== undefined && !(isRecord(definitions) && Object.hasOwn(definitions, name))) unresolved.add(value);
      }
      return [...unresolved].map((reference) => diagnostic("source_spec_reference_unresolved", file, { reference: shown(reference) }));
    });
}

function repeatedFailures(annotations) {
  return [...annotations].flatMap(([file, entries]) => {
    const counts = new Map();
    for (const label of entries.map(({ plane, id }) => labelOf(plane, id))) counts.set(label, (counts.get(label) ?? 0) + 1);
    return [...counts]
      .filter(([, count]) => count > 1)
      .map(([label, count]) => diagnostic("source_spec_operation_repeated", file, { count, label }));
  });
}

function missingFailures(corpus, annotations) {
  const file = corpus.config.root.index;
  return [...indexedOperations(corpus)].flatMap(([key, operation]) => {
    const spec = sourceOf(operation);
    const entries = annotations.get(spec);
    if (entries === undefined || entries.some((annotation) => annotates(annotation, operation))) return [];
    return [diagnostic("source_spec_operation_missing", file, { key, spec, label: labelOf(operation.plane.name, operation.id) })];
  });
}
