import { checkNames } from "../diagnostics.mjs";
import { indexedOperations } from "../corpus/inventory.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { distinctSelectors, sourceRoutes, validSelector } from "../../../shared/selectors.mjs";
import { diagnostic } from "./failure.mjs";

export const routingCheck = { name: checkNames.routing, run };

function run(corpus) {
  const { config, sources } = corpus;
  const { id_key: id, plane_key: plane, full_path_key: fullPath } = config.sources;
  const bySpec = new Map();
  const groups = new Map();
  const indexed = indexedOperations(corpus);
  const failures = [];
  for (const { folder } of corpus.operations) {
    if (!indexed.has(folder)) failures.push(diagnostic("routing_operation_unknown", folder, { key: folder }));
  }
  for (const [key, operation] of indexed) {
    const file = contractFile(config, key);
    const contract = corpus.json(file);
    if (!contract || contract.plane !== operation.plane.name || contract.spotultra_id !== operation.id ||
        typeof contract.method !== "string" || !contract.method || typeof contract.path !== "string" || !contract.path.startsWith("/")) {
      failures.push(diagnostic("routing_operation_unreachable", file, { key }));
      continue;
    }
    const spec = operation.source;
    if (!bySpec.has(spec)) bySpec.set(spec, sourceRoutes(sources.json(spec), { id, plane, fullPath }));
    const source = bySpec.get(spec).get(contract.plane + "/" + operation.id);
    if (!source || source.method !== contract.method || source.path !== contract.path) {
      failures.push(diagnostic("routing_route_mismatch", file, { key, spec, method: contract.method, path: contract.path }));
    }
    const route = contract.method + " " + contract.path;
    if (!groups.has(route)) groups.set(route, []);
    groups.get(route).push({ key, file, contract, directory: operation.plane.directory });
  }
  for (const [route, group] of groups) {
    const seen = [];
    for (const { key, file, contract, directory } of group) {
      const conditional = directory === config.operation.selector_plane;
      const expected = conditional || group.length > 1;
      if ((contract.selector !== undefined) !== expected ||
          (expected && (!validSelector(contract, config.operation.release_flag.names) ||
            (conditional && !contract.selector.conditions)))) {
        failures.push(diagnostic("routing_selector_invalid", file, { key, route }));
        continue;
      }
      for (const other of seen) {
        if (!distinctSelectors(contract, other.contract, conditional)) {
          failures.push(diagnostic("routing_route_duplicate", file, { key, route, other: other.key }));
        }
      }
      seen.push({ key, contract });
    }
  }
  return failures;
}
