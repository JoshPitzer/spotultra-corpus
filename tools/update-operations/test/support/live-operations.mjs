import assert from "node:assert/strict";
import path from "node:path";
import { repositoryRoot } from "../../lib/config.mjs";
import { generateContract } from "../../lib/contract/generate.mjs";
import { readJson } from "../../lib/files.mjs";
import { findOperation } from "../../lib/spec/authoring.mjs";
import { config } from "./fixture.mjs";

const read = (root, file) => readJson(path.join(root, file));

function operationOf(key, entry, root) {
  const [, id] = key.split("/");
  const contract = read(root, `${key}/${config.corpus.contract}`);
  const document = read(root, entry.path);
  const found = findOperation(document, contract.plane, id, config.authoring.operationKeys);
  assert.ok(found, `${key} is not in ${entry.path}`);
  const { operation, method } = found;
  return { key, contract, document, operation, generate: () => generateContract({ definitions: document.definitions ?? {}, operation, method, plane: contract.plane, id, executionIdentity: contract.execution_identity, rules: config.contract }) };
}

export function liveOperation(key, root) {
  const [directory, id] = key.split("/");
  return operationOf(key, read(root, config.corpus.index).ids[directory][id], root);
}

export function liveContract(key, generated, root) {
  const { contract, generate } = liveOperation(key, root);
  return generated ? generate() : contract;
}

export function* liveOperations(root = repositoryRoot) {
  for (const [directory, entries] of Object.entries(read(root, config.corpus.index).ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      if (!entry.retired) yield operationOf(`${directory}/${id}`, entry, root);
    }
  }
}
