import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const config = loadConfig();
const index = read("index.json");
function contracts(id) {
  const published = read(`fabric/${id}/operation-contract/operation-contract.json`);
  const document = read(index.ids.fabric[id].path);
  const found = findOperation(document, "Fabric", id, config.authoring.operationKeys);
  const generated = generateContract({ definitions: document.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: published.execution_identity, rules: config.contract });
  return [generated, published];
}
const response = (contract, status = 200) => contract.response.variants.find((variant) => variant.status === status);
for (const [label, position] of [["source generation", 0], ["published contract", 1]]) {
  test(`fabric/558 exposes generated KQL results and retains the documented fields (${label})`, () => {
    const { members } = response(contracts("558")[position]);
    for (const name of ["kqlQuery", "error"]) {
      assert.deepEqual(members.find((field) => field.name === name), { name, type: "string", always_present: false });
    }
    const results = members.find((field) => field.name === "kqlQueries");
    assert.equal(results.type, "array");
    assert.equal(results.always_present, false);
    assert.equal(results.items.type, "object");
    const fields = new Map(results.items.members.map((field) => [field.name, field]));
    assert.equal(fields.get("kqlQuery").type, "string");
    assert.equal(fields.get("statusCode").type, "integer");
    for (const name of ["errorDetails", "additionalInformation.errors", "additionalInformation.disabledPlugins",
      "additionalInformation.textualInformation", "additionalInformation.failureSuggestions"]) {
      assert.equal(fields.get(name)?.nullable, true, name);
    }
  });
  test(`Airflow settings require both arrays and an explicit triggerer state (${label})`, () => {
    const { members } = contracts("139")[position].body;
    assert.deepEqual(members.filter((member) => member.required).map((member) => member.name),
      ["environmentVariables", "airflowConfigurationOverrides", "triggerers"]);
  });
  test(`restore point updates can return a required null description (${label})`, () => {
    const contract = contracts("672")[position];
    const description = response(contract).members.find((member) => member.name === "description");
    assert.deepEqual(description, { name: "description", type: "string", always_present: true, nullable: true });
    assert.equal(contract.body.members.find((member) => member.name === "description").nullable, undefined);
  });
  for (const id of ["707", "708", "709", "710"]) {
    test(`fabric/${id} accepts the All response with a null selection and keeps Selected input requirements (${label})`, () => {
      const contract = contracts(id)[position];
      const variant = response(contract, id === "710" ? 201 : 200);
      const prefix = id === "707" ? "value[]." : "";
      const containers = ["extendedLineageExecutionContext", "settings", "settings.environment"];
      assert.deepEqual([...(variant.nullable_containers ?? [])].sort(), containers.map((name) => prefix + name));
      const members = prefix ? variant.members.find((member) => member.name === "value").items.members : variant.members;
      const selection = "currentLakehouseExecutionContext.selectedMlvs";
      const field = members.find((member) => member.name === selection);
      assert.equal(field.nullable, true);
      assert.equal(field.items.type, "string");
      const mode = "currentLakehouseExecutionContext.mode";
      const branches = variant.discriminators.find((entry) => entry.path === prefix + mode).branches;
      assert.deepEqual(branches.find((entry) => entry.value === "All").members, [prefix + selection]);
      assert.deepEqual(branches.find((entry) => entry.value === "All").required, []);
      assert.deepEqual(branches.find((entry) => entry.value === "Selected").required, [prefix + selection]);
      if (contract.body) {
        const request = contract.body.discriminators.find((entry) => entry.path === mode).branches;
        assert.deepEqual(request.find((entry) => entry.value === "All").members, []);
        assert.deepEqual(request.find((entry) => entry.value === "Selected").required, [selection]);
      }
    });
  }
  test(`fabric/134 accepts inline requirements as plain text or an existing filePath (${label})`, () => {
    const contract = contracts("134")[position];
    assert.deepEqual(contract.body.root, { type: "string" });
    assert.equal(contract.body.wire_format, "text");
    assert.equal(contract.body.media_type, "text/plain");
    assert.equal(contract.body.required, false);
    assert.deepEqual(contract.query_parameters.members.find((member) => member.name === "filePath"),
      { name: "filePath", type: "string", required: false });
  });
  test(`workload assignment field follows the populated service response (${label})`, () => {
    const members = response(contracts("101")[position]).members.find((member) => member.name === "value").items.members;
    assert.equal(members.some((member) => member.name === "isAssignedToTenant"), false);
    assert.deepEqual(members.find((member) => member.name === "assignedToTenant"), { name: "assignedToTenant", type: "boolean", always_present: true });
  });
  for (const [id, containers] of [["110", ["value[].outbound.connections", "value[].outbound.gateways"]], ["439", ["value[].properties.syncDetails"]], ["440", ["properties.syncDetails"]], ["442", ["properties.syncDetails"]], ["443", ["properties.syncDetails"]], ["720", ["previousEncryptionDetail"]]]) {
    test(`fabric/${id} accepts its nullable response containers without removing their child schema (${label})`, () => {
      const variant = response(contracts(id)[position], id === "440" ? 201 : 200);
      for (const container of containers) assert.ok(variant.nullable_containers.includes(container));
      assert.deepEqual(variant.nullable_containers, [...variant.nullable_containers].sort());
      const members = id === "110" || id === "439" ? variant.members.find((member) => member.name === "value").items.members : variant.members;
      assert.ok(members.some((member) => member.name.startsWith(containers[0].replace("value[].", "") + ".")));
    });
  }
  for (const id of ["623", "624"]) {
    test(`fabric/${id} keeps audit actions required, typed and nullable only in the response (${label})`, () => {
      const contract = contracts(id)[position];
      assert.deepEqual(response(contract).members.find((member) => member.name === "auditActionsAndGroups"), { name: "auditActionsAndGroups", type: "array", always_present: true, nullable: true, items: { type: "string" } });
      assert.ok(!contract.body?.members.some((member) => member.name === "auditActionsAndGroups"));
    });
  }
  test(`mounted factory creation requires at least one complete definition part (${label})`, () => {
    const body = contracts("490")[position].body;
    const parts = body.members.find((member) => member.name === "definition.parts");
    assert.equal(parts.required, true);
    assert.equal(parts.min_items, 1);
    assert.deepEqual(parts.items.members.filter((member) => member.required).map((member) => member.name),
      ["path", "payload", "payloadType"]);
    assert.ok(body.required_wrappers.some((wrapper) => wrapper.path === "definition" && wrapper.when === "always"));
    assert.equal(body.members.find((member) => member.name === "definition.format").required, false);
  });
  test(`snapshot creation requires its parent but leaves the timestamp optional (${label})`, () => {
    const body = contracts("653")[position].body;
    assert.equal(body.members.find((member) => member.name === "creationPayload.parentWarehouseId").required, true);
    assert.equal(body.members.find((member) => member.name === "creationPayload.snapshotDateTime").required, false);
    assert.ok(body.required_wrappers.some((wrapper) => wrapper.path === "creationPayload" && wrapper.when === "always"));
  });
  test(`policy-set creation requires one creation branch (${label})`, () => {
    assert.deepEqual(contracts("836")[position].body.member_groups, [{ members: ["definition", "creationPayload"], choose: "exactly_one" }]);
  });
  test(`semantic-view pagination and response use the same data collection (${label})`, () => {
    const variant = response(contracts("863")[position]);
    assert.equal(variant.pagination.collection_path, "data");
    assert.equal(variant.members.find((member) => member.name === "data").type, "array");
    assert.equal(variant.members.find((member) => member.name === "data").always_present, true);
    assert.equal(variant.members.some((member) => member.name === "value"), false);
  });
}
test("the Digital Twin Builder Flow reference is derived from both IDs", () => {
  const path = "creationPayload.digitalTwinBuilderItemReference";
  const tag = contracts("230")[1].body.discriminators.find((entry) => entry.path === path + ".referenceType");
  assert.equal(tag.ownership, "derived");
  assert.equal(tag.derived_value, "ById");
  assert.deepEqual(tag.branches[0].required, [path + ".itemId", path + ".workspaceId"]);
  const directory = read("fabric/230/operation-contract/operation-contract-value-directory.json");
  assert.ok(!directory.members.some((member) => member.member === "body:" + tag.path));
});

test("semantic-view identity lookup consumes the corrected collection", () => {
  const source = read("fabric/895/operation-contract/operation-contract-value-source.json");
  const member = source.members.find((member) => member.member === "path_parameters:semanticViewName");
  assert.equal(member.source.records, "response:data[]");
  assert.equal(member.source.identity, "response:data[].name");
});

// A refresh starts with a child allowance already published, then learns its parent.
// Preserve both allowances and canonicalize the merger's appended parent path.
test("contract refresh sorts a new nullable parent before its existing child", async () => {
  const { refreshContract } = await import("../lib/contract/build.mjs");
  const base = { response: { variants: [{ status: 200, members: [], nullable_containers: ["properties.syncDetails.errorInfo"] }] } };
  const after = structuredClone(base);
  after.response.variants[0].nullable_containers.unshift("properties.syncDetails");
  const result = refreshContract({ existing: structuredClone(base), before: base, after, store: { enums: new Map() }, rules: config.contract, where: "fixture" });
  assert.deepEqual(result.conflicts, []);
  assert.deepEqual(result.contract.response.variants[0].nullable_containers, ["properties.syncDetails", "properties.syncDetails.errorInfo"]);
});
