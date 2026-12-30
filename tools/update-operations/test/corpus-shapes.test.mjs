import assert from "node:assert/strict";
import test from "node:test";
import { liveOperations } from "./support/live-operations.mjs";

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

test("no contract declares a plain value where its spec copy describes a record, in any response of any live operation", () => {
  let count = 0;
  const wrong = [];
  for (const { key, contract, generate } of liveOperations()) {
    count += 1;
    const generated = generate();
    for (const variant of contract.response.variants) {
      const described = generated.response.variants.find((candidate) => candidate.status === variant.status);
      if (!described) continue;
      if (described.root && variant.root && isRecordShape(shapeOf(described.root)) && isPlainShape(shapeOf(variant.root))) wrong.push(`${key} ${variant.status} root: ${shapeOf(variant.root)}, spec ${shapeOf(described.root)}`);
      const declared = shapes(variant.members, "", new Map());
      const describedShapes = shapes(described.members, "", new Map());
      for (const [name, shape] of describedShapes) {
        if (isRecordShape(shape) && declared.has(name) && isPlainShape(declared.get(name))) wrong.push(`${key} ${variant.status} ${name}: ${declared.get(name)}, spec ${shape}`);
      }
      for (const [name, shape] of declared) {
        if (isPlainShape(shape) && !describedShapes.has(name) && [...describedShapes.keys()].some((other) => other.startsWith(`${name}.`))) wrong.push(`${key} ${variant.status} ${name}: ${shape}, spec a record`);
      }
    }
  }
  assert.ok(count > 1000, `${count} live operations`);
  assert.deepEqual(wrong, []);
});
