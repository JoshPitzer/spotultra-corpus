import assert from "node:assert/strict";
import path from "node:path";
import { repositoryRoot } from "../../lib/config.mjs";
import { generateContract } from "../../lib/contract/generate.mjs";
import { readJson } from "../../lib/files.mjs";
import { findOperation } from "../../lib/spec/authoring.mjs";
import { config } from "./fixture.mjs";

export function* liveOperations(root = repositoryRoot) {
  const read = (file) => readJson(path.join(root, file));
  for (const [directory, entries] of Object.entries(read(config.corpus.index).ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      if (entry.retired) continue;
      const key = `${directory}/${id}`;
      const contract = read(`${key}/${config.corpus.contract}`);
      const document = read(entry.path);
      const found = findOperation(document, contract.plane, id, config.authoring.operationKeys);
      assert.ok(found, `${key} is not in ${entry.path}`);
      const { operation, method } = found;
      yield { key, contract, operation, generate: () => generateContract({ definitions: document.definitions ?? {}, operation, method, plane: contract.plane, id, executionIdentity: contract.execution_identity, rules: config.contract }) };
    }
  }
}
