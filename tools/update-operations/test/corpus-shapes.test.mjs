import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, planeOf, repositoryRoot } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const config = loadConfig();
const scalars = new Set(["string", "integer", "number", "boolean"]);
const shapeOf = (node) => (node.type === "array" ? `array<${node.items?.type}>` : node.type);
const isRecordShape = (shape) => shape === "object" || shape === "array<object>";
const isPlainShape = (shape) => scalars.has(shape) || [...scalars].some((scalar) => shape === `array<${scalar}>`);

function shapes(members, prefix, found) {
  for (const member of members ?? []) {
    const name = `${prefix}${member.name}`;
    found.set(name, shapeOf(member));
    shapes(member.members, `${name}.`, found);
    shapes(member.items?.members, `${name}[].`, found);
  }
  return found;
}

function liveOperations() {
  const index = readJson(path.join(repositoryRoot, config.corpus.index));
  return Object.entries(index.ids).flatMap(([directory, ids]) =>
    Object.entries(ids)
      .filter(([, entry]) => entry.retired === undefined)
      .map(([id, entry]) => ({ directory, id, spec: entry.path })),
  );
}

test("no contract declares a plain value where its spec copy describes a record, in any response of any live operation", () => {
  const operations = liveOperations();
  const wrong = [];
  for (const { directory, id, spec } of operations) {
    const plane = planeOf(config, directory);
    const document = readJson(path.join(repositoryRoot, spec));
    const contract = readJson(path.join(repositoryRoot, directory, id, config.corpus.contract));
    const found = findOperation(document, plane.name, id, config.authoring.operationKeys);
    assert.ok(found, `${directory}/${id} is not in ${spec}`);
    const generated = generateContract({ definitions: document.definitions ?? {}, operation: found.operation, method: found.method, plane: plane.name, id, executionIdentity: contract.execution_identity, rules: config.contract });
    for (const variant of contract.response.variants) {
      const described = generated.response.variants.find((candidate) => candidate.status === variant.status);
      if (!described) continue;
      if (described.root && variant.root && isRecordShape(shapeOf(described.root)) && isPlainShape(shapeOf(variant.root))) wrong.push(`${directory}/${id} ${variant.status} root: ${shapeOf(variant.root)}, spec ${shapeOf(described.root)}`);
      const declared = shapes(variant.members, "", new Map());
      const describedShapes = shapes(described.members, "", new Map());
      for (const [name, shape] of describedShapes) {
        if (isRecordShape(shape) && declared.has(name) && isPlainShape(declared.get(name))) wrong.push(`${directory}/${id} ${variant.status} ${name}: ${declared.get(name)}, spec ${shape}`);
      }
      for (const [name, shape] of declared) {
        if (isPlainShape(shape) && !describedShapes.has(name) && [...describedShapes.keys()].some((other) => other.startsWith(`${name}.`))) wrong.push(`${directory}/${id} ${variant.status} ${name}: ${shape}, spec a record`);
      }
    }
  }
  assert.ok(operations.length > 1000, `${operations.length} live operations`);
  assert.deepEqual(wrong, []);
});
