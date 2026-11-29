import { loadSpec, operationTrail } from "./sources/spec.mjs";

export function specCache(root, config) {
  const cache = new Map();
  return (relative) => {
    if (!cache.has(relative)) cache.set(relative, loadSpec(root, relative, config.patterns, config.annotation_prefix, config.locator_policy));
    return cache.get(relative);
  };
}

export function operationContext(operation, specAt, sources, pages) {
  const spec = specAt(operation.spec);
  return { spec, own: operationTrail(spec, operation.id, operation.name), specAt, documentation: sources.documentation, reference: sources.reference, specWindows: sources.specWindows, pages };
}
