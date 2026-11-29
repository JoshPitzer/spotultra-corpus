import { isDeepStrictEqual } from "node:util";

const annotation = (corpus) => corpus.config.contract.trackingAnnotation;

export function annotationsOf(corpus) {
  const found = new Map();
  for (const operation of corpus.operations.values()) {
    const value = operation.found?.operation[annotation(corpus)];
    if (value !== undefined) found.set(operation.key, value);
  }
  return found;
}

export function applyAnnotations(corpus, annotations) {
  const touched = new Set();
  for (const operation of corpus.operations.values()) {
    if (!operation.found) continue;
    const wanted = annotations.get(operation.key)?.lifecycles;
    if (isDeepStrictEqual(operation.found.operation[annotation(corpus)], wanted)) continue;
    if (wanted === undefined) delete operation.found.operation[annotation(corpus)];
    else operation.found.operation[annotation(corpus)] = wanted;
    touched.add(operation.spec);
  }
  return [...touched].sort();
}
