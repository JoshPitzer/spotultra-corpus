import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { loadConfig } from "../update-operations/lib/config.mjs";
import { operationAnnotation } from "../update-operations/lib/contract/annotations.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const keys = authoring.operationKeys;
const numberOf = id => id?.split("/")[1];

export function sourceContracts(root, provider, declaration) {
  const annotation = operationAnnotation(rules, declaration);
  const index = readJson(path.join(root, corpus.index)).ids[provider.directory];
  const specs = new Map();
  return {
    isLive(id) {
      const number = numberOf(id);
      const entry = index[number];
      return Boolean(entry) && !entry.retired && id === provider.directory + "/" + number;
    },
    read(id, method) {
      const number = numberOf(id);
      const { path: spec } = index[number];
      const contract = readJson(path.join(root, id, corpus.contract));
      if (!specs.has(spec)) specs.set(spec, readJson(path.join(root, spec)));
      const found = findOperation(specs.get(spec), provider.name, number, keys);
      if (!found || contract.plane !== provider.name || contract.spotultra_id !== number || contract.method !== method ||
          found.method.toUpperCase() !== method || found.operation.operationId !== contract.operation ||
          found.operation[keys.fullPath] !== contract.path || found.operation[keys.host] !== contract.host ||
          !annotation || !isDeepStrictEqual(found.operation[annotation], contract[declaration])) throw new Error(id + " " + declaration + " source mismatch");
      return contract;
    },
  };
}
