import assert from "node:assert/strict";
import { test } from "node:test";
import { directoryMembers, refreshDirectory } from "../lib/directory/derive.mjs";
import { config } from "./support/fixture.mjs";

const contract = {
  path_parameters: { members: [{ name: "workspaceId", type: "string", required: true, format: "uuid" }] },
  query_parameters: { members: [{ name: "beta", type: "boolean", required: true }, { name: "comp", type: "string", required: true, fixed_value: "list" }] },
  body: { required: true, root: { type: "object" }, members: [{ name: "displayName", type: "string", required: true }, { name: "folderId", type: "string", required: false, format: "uuid" }] },
};

test("writes one instruction per input from the templates", () => {
  const records = directoryMembers(contract, { beta: "true" }, config.valueDirectory);
  assert.deepEqual(records.map((record) => record.member), ["path_parameters:workspaceId", "query_parameters:beta", "body:displayName", "body:folderId"]);
  assert.match(records[0].instruction, /Copy the workspace identifier/);
  assert.match(records[1].instruction, /fixes beta to true/);
  assert.match(records[3].instruction, /specific folder/);
});

test("leaves out fixed values and keeps the existing wording of an unchanged input", () => {
  const records = refreshDirectory([{ member: "body:displayName", instruction: "Hand-written." }], contract, {}, config.valueDirectory);
  assert.ok(!records.some((record) => record.member === "query_parameters:comp"));
  assert.equal(records.find((record) => record.member === "body:displayName").instruction, "Hand-written.");
});

test("directory identity format and whole-body instruction follow the directory settings", () => {
  const rules = { ...config.valueDirectory, rootBody: { address: "body:fixture", description: "input content" }, swagger: { ...config.valueDirectory.swagger, uuidFormat: "fixture-id" } };
  const records = directoryMembers({ path_parameters: { members: [{ name: "owner", format: "fixture-id", required: true }] }, body: { required: true, root: { type: "string" } } }, {}, rules);
  assert.match(records[0].instruction, /owner identifier/);
  assert.equal(records[1].member, "body:fixture");
  assert.match(records[1].instruction, /input content/);
});
