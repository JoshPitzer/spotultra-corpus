import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (name) => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const config = loadConfig();
const index = read("index.json");

function tableMembers(contract, id) {
  const members = contract.response.variants.find((variant) => variant.status === 200).members;
  return id === "63" ? members : members.find((member) => member.name === "tables").items.members;
}

function columnType(contract, id) {
  return tableMembers(contract, id).find((member) => member.name === "columns").items.members.find((member) => member.name === "type_name");
}

for (const id of ["63", "64"]) {
  test(`onelake/${id} generates an open string column type from its authored source`, () => {
    const document = read(index.ids.onelake[id].path);
    const found = findOperation(document, "OneLake", id, config.authoring.operationKeys);
    const generated = generateContract({ definitions: document.definitions ?? {}, operation: found.operation, method: found.method, plane: "OneLake", id, executionIdentity: "either", rules: config.contract });
    const member = columnType(generated, id);
    assert.equal(member.type, "string");
    assert.equal(member.always_present, true);
    assert.equal(member.enum, undefined);
    assert.equal(member._enum, undefined);
  });

  test(`onelake/${id} publishes column type strings without a closed symbolic enum`, () => {
    const member = columnType(read(`onelake/${id}/operation-contract/operation-contract.json`), id);
    assert.equal(member.type, "string");
    assert.equal(member.always_present, true);
    assert.notEqual(member.nullable, true);
    assert.equal(member.enum_ref, undefined);
  });

  test(`onelake/${id} preserves the separate format and nullable table-type constraints`, () => {
    const members = tableMembers(read(`onelake/${id}/operation-contract/operation-contract.json`), id);
    assert.equal(members.find((member) => member.name === "data_source_format").enum_ref, 313);
    const table = members.find((member) => member.name === "table_type");
    // Microsoft documents only null for table_type, so it is a nullable string with no enum.
    assert.equal(table.type, "string");
    assert.equal(table.enum_ref, undefined);
    assert.equal(table.nullable, true);
  });
}

test("OneLake list-table column-type predicates use returned text instead of symbolic enum values", () => {
  const source = read("onelake/64/operation-contract/operation-contract-value-source.json");
  const condition = source.lists.flatMap((list) => list.conditions).find((entry) => entry.member === "response:tables[].columns[].type_name");
  assert.equal(condition.compare, "value");
  assert.equal(condition.enum_ref, undefined);
});
