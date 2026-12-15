import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? fileURLToPath(new URL("../../", import.meta.url));
const inputs = (id) => JSON.parse(readFileSync(path.join(root, "power-bi", id, "operation-contract/operation-contract-value-source.json"), "utf8")).members;

test("tile cloning excludes read-only source dashboards without restricting reads or destinations", () => {
  const members = inputs("88");
  const source = members.find((member) => member.member === "path_parameters:dashboardId");
  assert.equal(source.source.operation, "power-bi/82");
  assert.deepEqual(source.records.excludes, [{ member: "response:value[].isReadOnly", values: [true] }]);
  const tile = members.find((member) => member.member === "path_parameters:tileId");
  assert.equal(tile.source.operation, "power-bi/86");
  assert.deepEqual(tile.source.context, [{ input: source.member, from: source.member }]);
  assert.equal(members.find((member) => member.member === "body:targetDashboardId").records, undefined);
  assert.equal(inputs("86").find((member) => member.member === source.member).records, undefined);
});
