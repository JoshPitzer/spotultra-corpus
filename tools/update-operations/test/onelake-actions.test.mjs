import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = name => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const config = loadConfig();
const index = read("index.json");
function contract(id) {
  const document = read(index.ids.onelake[id].path);
  const found = findOperation(document, "OneLake", id, config.authoring.operationKeys);
  return generateContract({ definitions: document.definitions ?? {}, operation: found.operation, method: found.method, plane: "OneLake", id, executionIdentity: "either", rules: config.contract });
}
test("delegation key input precision excludes fractional Start and Expiry and protects the signing value", () => {
  const c = contract("12");
  for (const name of ["Start", "Expiry"]) {
    const member = c.body.members.find(m => m.name === name);
    assert.equal(member.format, "date-time");
    const pattern = new RegExp(member.pattern);
    assert.equal(pattern.test("2026-01-01T12:34:56Z"), true);
    for (const fraction of ["000", "123", "1234567"]) assert.equal(pattern.test(`2026-01-01T12:34:56.${fraction}Z`), false);
  }
  assert.deepEqual(c.response.variants[0].members.find(m => m.name === "Value").sensitivity, { kind: "credential", when: "always" });
});
test("DFS reads declare both complete and partial binary results", () => {
  const c = contract("43");
  for (const status of [200, 206]) {
    const variant = c.response.variants.find(v => v.status === status);
    assert.equal(variant.root.type, "binary");
    assert.equal(variant.lifecycle.kind, "terminal");
  }
});
test("DFS reads preserve private artifact protections on both binary success variants", () => {
  const expected = {
    maximum_bytes: 1073741824,
    allowed_media_types: ["application/octet-stream"],
    logical_filename: "onelake-043-read-download.bin",
  };
  for (const status of [200, 206]) {
    assert.deepEqual(contract("43").response.variants.find(v => v.status === status).private_artifact_output, expected);
  }
});
test("published DFS range downloads retain the authored private artifact protections", () => {
  const published = read("onelake/43/operation-contract/operation-contract.json");
  for (const status of [200, 206]) {
    assert.deepEqual(
      published.response.variants.find(v => v.status === status).private_artifact_output,
      contract("43").response.variants.find(v => v.status === status).private_artifact_output,
    );
  }
});
test("Get Properties preserves DFS properties, Blob metadata and copy tracking on regeneration", () => {
  const published = read("onelake/44/operation-contract/operation-contract.json");
  const headers = c => c.response.variants.find(v => v.status === 200).headers.members;
  const generated = headers(contract("44"));
  assert.deepEqual(headers(published), generated);
  assert.deepEqual(generated.find(m => m.name === "x-ms-meta-*"), {
    name: "x-ms-meta-*", type: "object", additional_properties_type: "string", always_present: false,
  });
  for (const name of ["x-ms-properties", "x-ms-copy-id", "x-ms-copy-status"]) {
    assert.deepEqual(generated.find(m => m.name === name), { name, type: "string", always_present: false });
  }
});
for (const id of ["49", "50", "51"]) test(`action ${id} has an empty response and its own request shape`, () => {
  const c = contract(id);
  const variant = c.response.variants.find(v => v.status === (id === "49" ? 202 : 200));
  assert.ok(variant);
  assert.equal(variant.root, undefined);
  assert.equal(variant.members, undefined);
  if (id === "49") {
    assert.equal(c.body.root.type, "binary");
    assert.equal(c.body.required, true);
    assert.equal(variant.lifecycle.kind, "accepted_untrackable");
  } else assert.equal(c.body, undefined);
});
test("DFS acquire requires a proposed ID and duration without an existing lease", () => {
  const directory = "onelake/52/operation-contract";
  const generated = contract("52").header_parameters.members;
  const published = read(`${directory}/operation-contract.json`).header_parameters.members;
  const sources = read(`${directory}/operation-contract-value-source.json`).members;
  assert.deepEqual(published, generated);
  assert.equal(published.find(m => m.name === "x-ms-lease-action").fixed_value, "acquire");
  for (const name of ["x-ms-proposed-lease-id", "x-ms-lease-duration", "x-ms-lease-id"]) {
    const required = name !== "x-ms-lease-id";
    assert.equal(published.find(m => m.name === name).required, required);
    const source = sources.find(m => m.member === `header_parameters:${name}`);
    assert.equal(source.required, required);
    assert.equal(source.kind, required ? "person" : "runtime");
  }
});
test("DFS acquire accepts the published 200 and observed 201 as terminal lease responses", () => {
  const generated = contract("52").response.variants;
  const published = read("onelake/52/operation-contract/operation-contract.json").response.variants;
  assert.deepEqual(published, generated);
  assert.deepEqual(published.map(variant => variant.status), [200, 201]);
  for (const variant of published) {
    assert.equal(variant.lifecycle.kind, "terminal");
    assert.equal(variant.root, undefined);
    assert.ok(variant.headers.members.some(member => member.name === "x-ms-lease-id"));
  }
});
for (const id of ["54", "55", "56"]) test(`lease action ${id} requires the service-enforced handle`, () => {
  assert.equal(contract(id).header_parameters.members.find(m => m.name === "x-ms-lease-id").required, true);
});
test("lease break declares 202 without asserting completed lease state", () => {
  const c = contract("53");
  const accepted = c.response.variants.find(v => v.status === 202);
  assert.equal(accepted.lifecycle.kind, "accepted_untrackable");
  assert.equal(accepted.root, undefined);
  assert.equal(c.header_parameters.members.find(m => m.name === "x-ms-lease-id").required, false);
});
