import path from "node:path";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { readJson } from "../../update-operations/lib/files.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { settings } from "./config.mjs";

export function loadCorpus(root = repositoryRoot) {
  const config = loadConfig();
  const index = readJson(path.join(root, config.corpus.index));
  const planes = new Map(config.corpus.planes.map((plane) => [plane.directory, plane.name]));
  const operations = new Map();
  const specs = new Map();
  for (const [directory, ids] of Object.entries(index.ids)) {
    for (const [id, entry] of Object.entries(ids)) {
      if (entry.retired !== undefined) continue;
      const key = path.posix.join(directory, id);
      if (!specs.has(entry.path)) specs.set(entry.path, readJson(path.join(root, entry.path)));
      const found = findOperation(specs.get(entry.path), planes.get(directory), id, config.authoring.operationKeys);
      const contract = readJson(path.join(root, directory, id, config.corpus.contract));
      operations.set(key, { key, directory, id, plane: planes.get(directory), spec: entry.path, found, contract });
    }
  }
  const policies = readJson(path.join(root, config.corpus.lifecyclePolicies));
  return { root, config, operations, policies, specs, enums: new Map(), rulings: readJson(path.join(root, settings.rulings)) };
}
