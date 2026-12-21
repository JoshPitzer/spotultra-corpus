import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? fileURLToPath(new URL("../../", import.meta.url));
const read = (name) => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const input = () => read("fabric/366/operation-contract/operation-contract-value-source.json").members.find((member) => member.member === "path_parameters:itemId");
test("identity assignment restricts candidates without restricting general inventory", () => {
  const member = input();
  assert.equal(member.source.operation, "fabric/343");
  assert.deepEqual(member.records.requires, [{ member: "response:value[].type", values: ["Lakehouse", "Eventstream"] }]);
  const inventory = read("enum/8/enum.json").values;
  for (const type of ["DataPipeline", "Notebook", "Lakehouse", "Eventstream"]) assert.ok(inventory.includes(type));
  assert.match(member.records.reason, /not that Eventstream source qualification/);
});
test("typed holders cannot bypass the assignment type boundary", () => {
  const member = input();
  assert.deepEqual(member.source.held_by.map((holder) => holder.operation), ["fabric/285", "fabric/410"]);
  for (const holder of member.source.held_by) assert.deepEqual(holder.context, [{ input: "path_parameters:workspaceId", from_producer: "path_parameters:workspaceId" }]);
  assert.deepEqual(member.source.handed_over_by.map((handover) => handover.operation).sort(), ["fabric/286", "fabric/344", "fabric/411"]);
});
