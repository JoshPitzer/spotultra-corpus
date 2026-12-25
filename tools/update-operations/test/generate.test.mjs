import assert from "node:assert/strict";
import { test } from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { config } from "./support/fixture.mjs";

const definitions = {
  "x.Request": { type: "object", required: ["displayName", "definition"], properties: { displayName: { type: "string" }, definition: { $ref: "#/definitions/x.Definition" } } },
  "x.Definition": { type: "object", required: ["parts"], properties: { format: { type: "string" }, parts: { type: "array", maxItems: 5, items: { type: "object", properties: { path: { type: "string" } } } } } },
  "x.Item": { type: "object", required: ["id"], properties: { id: { type: "string", format: "uuid" }, kind: { $ref: "#/definitions/x.Kind" } } },
  "x.Kind": { type: "string", enum: ["A", "B"], "x-ms-enum": { name: "Kind", modelAsString: true } },
  "x.Items": { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/x.Item" } }, continuationToken: { type: "string" }, continuationUri: { type: "string" } } },
};

function operation(extra) {
  return { operationId: "X_Op", "x-spotultra-full-path": "/v1/x?beta=true", "x-spotultra-host": "api.fabric.microsoft.com", ...extra };
}

test("preserves plain text only for string requests with an unambiguous text/plain media type", () => {
  const bodyFor = (consumes, schema = { type: "string" }, required = false) => generateContract({
    definitions,
    operation: operation({ consumes, produces: ["application/json"], parameters: [{ in: "body", name: "content", required, schema }], responses: { 200: {} } }),
    method: "post",
    plane: "Fabric",
    id: "9",
    executionIdentity: "either",
    rules: config.contract,
  }).body;
  for (const required of [false, true]) {
    assert.deepEqual(bodyFor(["text/plain"], undefined, required), {
      required, root: { type: "string" }, additional_properties_allowed: false, wire_format: "text", media_type: "text/plain",
    });
  }
  for (const consumes of [undefined, [], ["application/json"], ["text/plain", "application/json"]]) {
    assert.deepEqual(bodyFor(consumes), { required: false, root: { type: "string" }, additional_properties_allowed: false });
  }
  for (const schema of [{ type: "object" }, { type: "string", format: "binary" }]) {
    assert.deepEqual(bodyFor(["text/plain"], schema), bodyFor(undefined, schema));
  }
});

test("takes a host template's input from the parameter located in the host", () => {
  const contract = generateContract({
    definitions,
    operation: operation({
      "x-spotultra-host": "{serviceUri}",
      parameters: [{ in: "header", name: "x-mode", type: "string", required: true }, { in: "host", name: "serviceUri", type: "string", format: "uri", required: true }],
      responses: { 200: {} },
    }),
    method: "get",
    plane: "Fabric",
    id: "9",
    executionIdentity: "either",
    rules: config.contract,
  });
  assert.equal(contract.host, "{serviceUri}");
  assert.deepEqual(contract.host_parameters, { members: [{ name: "serviceUri", type: "string", required: true, format: "uri" }] });
  assert.deepEqual(contract.header_parameters.members.map((member) => member.name), ["x-mode"]);
});

test("flattens a request body, marks wrappers and closes request enums", () => {
  const contract = generateContract({
    definitions,
    operation: operation({ "x-ms-fabric-sdk-long-running-operation": true, parameters: [{ in: "body", name: "body", required: true, schema: { $ref: "#/definitions/x.Request" } }], responses: { 201: { schema: { $ref: "#/definitions/x.Item" } }, 202: {} } }),
    method: "post",
    plane: "Fabric",
    id: "9",
    executionIdentity: "either",
    rules: config.contract,
  });
  assert.equal(contract.path, "/v1/x");
  assert.deepEqual(contract.body.members.map((member) => member.name), ["displayName", "definition.format", "definition.parts"]);
  assert.equal(contract.body.members[2].max_items, 5);
  assert.deepEqual(contract.body.required_wrappers, [{ path: "definition", when: "always" }]);
  assert.deepEqual(contract.response.variants[1].lifecycle, { kind: "fabric_core_lro", result_status: 201 });
  assert.deepEqual(contract.response.variants[0].members[1].enum, { values: ["A", "B"], closed: false, type: "string", definition: "x.Kind" });
});

test("drops the continuation token input of a paged list and adds no pagination without x-ms-pageable", () => {
  const parameters = [{ in: "query", name: "continuationToken", type: "string" }];
  const paged = generateContract({ definitions, operation: operation({ "x-ms-pageable": { nextLinkName: "continuationUri" }, parameters, responses: { 200: { schema: { $ref: "#/definitions/x.Items" } } } }), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(paged.query_parameters, undefined);
  assert.deepEqual(Object.keys(paged.response.variants[0].pagination), ["collection_path", "continuation_uri_path", "continuation_token_path", "token_query_parameter"]);
  const plain = generateContract({ definitions, operation: operation({ parameters, responses: { 200: { schema: { $ref: "#/definitions/x.Items" } } } }), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(plain.response.variants[0].pagination, undefined);
  assert.equal(plain.query_parameters.members[0].name, "continuationToken");
});

test("gives a OneLake and a Fabric response their headers, the XML format, and a Power BI answer that is not accepted no headers", () => {
  const storage = operation({
    produces: ["application/xml"],
    parameters: [{ in: "header", name: "x-ms-client-request-id", type: "string" }, { in: "header", name: "x-ms-version", type: "string", required: true, "x-spotultra-fixed-value": "2026-06-06" }],
    responses: { 200: { headers: { "x-ms-request-id": { type: "string" }, Date: { type: "string", format: "date-time-rfc7231" } }, schema: { $ref: "#/definitions/x.Item" } } },
  });
  const onelake = generateContract({ definitions, operation: storage, method: "get", plane: "OneLake", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(onelake.header_parameters.members.map((member) => member.name), ["x-ms-version"]);
  assert.deepEqual(onelake.response.variants[0].headers.members, [{ name: "date", type: "string", format: "date-time-rfc7231", always_present: false }, { name: "x-ms-request-id", type: "string", always_present: false }]);
  assert.equal(onelake.response.variants[0].wire_format, "xml");
  const fabric = generateContract({ definitions, operation: storage, method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(fabric.response.variants[0].headers, onelake.response.variants[0].headers);
  const powerBi = generateContract({ definitions, operation: storage, method: "get", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(powerBi.response.variants[0].headers, undefined);
});

test("keeps the headers of an answer that is accepted with nothing to follow, in every plane", () => {
  const refresh = operation({ responses: { 202: { headers: { "x-ms-request-id": { type: "string", format: "uuid" }, Location: { type: "string", format: "url" } } } } });
  const contract = generateContract({ definitions, operation: refresh, method: "post", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(contract.response.variants[0].lifecycle, { kind: "accepted_untrackable" });
  assert.deepEqual(contract.response.variants[0].headers.members, [{ name: "location", type: "string", always_present: false }, { name: "x-ms-request-id", type: "string", format: "uuid", always_present: false }]);
  const bare = generateContract({ definitions, operation: operation({ responses: { 202: {} } }), method: "post", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(bare.response.variants[0].headers, undefined);
});

test("takes an answer's lifecycle from the tracking annotation for its status and keeps its members and headers", () => {
  const tracking = { kind: "accepted_with_reconciliation_read", read: { plane: "PowerBI", spotultra_id: "2", bindings: [{ from: "response:id", to: "path:itemId" }], completion: { path: "response:kind", pending_values: ["A"], succeeded_values: ["B"], failed_values: [] } } };
  const accepted = operation({ "x-spotultra-tracking": { 202: tracking }, responses: { 202: { headers: { "x-ms-request-id": { type: "string", format: "uuid" } }, schema: { $ref: "#/definitions/x.Item" } } } });
  const contract = generateContract({ definitions, operation: accepted, method: "post", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  const [variant] = contract.response.variants;
  assert.deepEqual(variant.lifecycle, tracking);
  assert.notEqual(variant.lifecycle, tracking);
  assert.deepEqual(variant.members.map((member) => member.name), ["id", "kind"]);
  assert.deepEqual(variant.headers.members.map((member) => member.name), ["x-ms-request-id"]);
  const continued = { kind: "terminal", continuation: { header: "x-ms-continuation", to: "query:continuation" } };
  const stepped = generateContract({ definitions, operation: operation({ "x-spotultra-tracking": { 200: continued }, responses: { 200: { schema: { $ref: "#/definitions/x.Item" } }, 201: { schema: { $ref: "#/definitions/x.Item" } } } }), method: "post", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(stepped.response.variants.map((entry) => entry.lifecycle), [continued, { kind: "terminal" }]);
  const untracked = generateContract({ definitions, operation: operation({ responses: { 202: { schema: { $ref: "#/definitions/x.Item" } } } }), method: "post", plane: "PowerBI", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(untracked.response.variants[0].lifecycle, { kind: "accepted_untrackable" });
  assert.deepEqual(untracked.response.variants[0].members.map((member) => member.name), ["id", "kind"]);
  const lro = generateContract({ definitions, operation: operation({ "x-ms-fabric-sdk-long-running-operation": true, responses: { 202: { schema: { $ref: "#/definitions/x.Item" } } } }), method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(lro.response.variants[0].members, undefined);
});

test("orders discriminator branches by code unit, whatever the locale", () => {
  const switched = {
    "x.Shape": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" } } },
    "x.Lower": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "b", properties: { lower: { type: "string" } } },
    "x.Upper": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "B", properties: { upper: { type: "string" } } },
    "x.First": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "a", properties: { first: { type: "string" } } },
  };
  const contract = generateContract({ definitions: switched, operation: operation({ responses: { 200: { schema: { $ref: "#/definitions/x.Shape" } } } }), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.deepEqual(contract.response.variants[0].discriminators[0].branches.map((branch) => branch.value), ["B", "a", "b"]);
});

test("carries the operation and parameter annotations the config names into the contract", () => {
  const annotated = operation({ "x-spotultra-effect": "read", parameters: [{ in: "query", name: "resource", type: "string", required: true, "x-spotultra-fixed-value": "file" }], responses: { 200: {} } });
  const contract = generateContract({ definitions, operation: annotated, method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.equal(contract.effect, "read");
  assert.equal(contract.query_parameters.members[0].fixed_value, "file");
});

const switchedParameters = {
  "x.Connection": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" }, parameters: { type: "array", items: { $ref: "#/definitions/x.Parameter" } } } },
  "x.Cloud": { allOf: [{ $ref: "#/definitions/x.Connection" }], "x-ms-discriminator-value": "Cloud", properties: { region: { type: "string" } } },
  "x.Gateway": { allOf: [{ $ref: "#/definitions/x.Connection" }], "x-ms-discriminator-value": "Gateway", properties: { gatewayId: { type: "string", format: "uuid" } } },
  "x.Parameter": { type: "object", discriminator: "dataType", required: ["dataType"], properties: { dataType: { type: "string" }, name: { type: "string" } } },
  "x.TextParameter": { allOf: [{ $ref: "#/definitions/x.Parameter" }], "x-ms-discriminator-value": "Text", properties: { value: { type: "string" } } },
  "x.FlagParameter": { allOf: [{ $ref: "#/definitions/x.Parameter" }], "x-ms-discriminator-value": "Flag", properties: { value: { type: "boolean" } } },
};

function switchedContract(where) {
  const schema = { $ref: "#/definitions/x.Connection" };
  const extra = where === "request"
    ? { parameters: [{ in: "body", name: "body", required: true, schema }], responses: { 201: {} } }
    : { responses: { 200: { schema } } };
  return generateContract({ definitions: switchedParameters, operation: operation(extra), method: where === "request" ? "post" : "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
}

test("lists a discriminator of array items once when the array sits under a switched parent", () => {
  for (const block of [switchedContract("request").body, switchedContract("response").response.variants[0]]) {
    assert.deepEqual(block.discriminators.map((entry) => entry.path), ["kind", "parameters[].dataType"]);
  }
});

test("types a response branch member by branch when its scalar type differs between branches", () => {
  const variant = switchedContract("response").response.variants[0];
  const items = variant.members.find((member) => member.name === "parameters").items.members;
  assert.deepEqual(items.find((member) => member.name === "value"), { name: "value", type: "discriminated_scalar", always_present: false });
  const switched = variant.discriminators.find((entry) => entry.path === "parameters[].dataType");
  assert.deepEqual(switched.branches.map((branch) => branch.member_types), [[{ path: "parameters[].value", type: "boolean" }], [{ path: "parameters[].value", type: "string" }]]);
});

test("drops a free-form object a branch declares when other branches flatten the same name into members", () => {
  const shapes = {
    "x.Source": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" } } },
    "x.Typed": { allOf: [{ $ref: "#/definitions/x.Source" }], "x-ms-discriminator-value": "Typed", properties: { properties: { $ref: "#/definitions/x.TypedProperties" } } },
    "x.Open": { allOf: [{ $ref: "#/definitions/x.Source" }], "x-ms-discriminator-value": "Open", properties: { properties: { $ref: "#/definitions/x.OpenProperties" } } },
    "x.TypedProperties": { type: "object", properties: { itemId: { type: "string" } } },
    "x.OpenProperties": { type: "object", properties: {} },
  };
  const contract = generateContract({ definitions: shapes, operation: operation({ responses: { 200: { schema: { $ref: "#/definitions/x.Source" } } } }), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  const variant = contract.response.variants[0];
  assert.deepEqual(variant.members.map((member) => member.name), ["kind", "properties.itemId"]);
  assert.deepEqual(variant.discriminators[0].branches.map((branch) => [branch.value, branch.members]), [["Open", []], ["Typed", ["properties.itemId"]]]);
});

test("types a request branch member by branch, carries a branch's format, and leaves a member with allowed values alone", () => {
  const body = switchedContract("request").body;
  const items = body.members.find((member) => member.name === "parameters").items.members;
  assert.deepEqual(items.find((member) => member.name === "value"), { name: "value", type: "discriminated_scalar", required: false });
  const switched = body.discriminators.find((entry) => entry.path === "parameters[].dataType");
  assert.deepEqual(switched.branches.map((branch) => branch.member_types), [[{ path: "parameters[].value", type: "boolean" }], [{ path: "parameters[].value", type: "string" }]]);
  const schema = { $ref: "#/definitions/x.Connection" };
  const request = (definitions) => generateContract({ definitions, operation: operation({ parameters: [{ in: "body", name: "body", required: true, schema }], responses: { 201: {} } }), method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract }).body;
  const dated = structuredClone(switchedParameters);
  dated["x.TextParameter"].properties.value.format = "date";
  const datedSwitch = request(dated).discriminators.find((entry) => entry.path === "parameters[].dataType");
  assert.deepEqual(datedSwitch.branches.map((branch) => branch.member_types), [[{ path: "parameters[].value", type: "boolean" }], [{ path: "parameters[].value", type: "string", format: "date" }]]);
  const listed = structuredClone(switchedParameters);
  listed["x.TextParameter"].properties.value.enum = ["A", "B"];
  const plain = request(listed);
  const value = plain.members.find((member) => member.name === "parameters").items.members.find((member) => member.name === "value");
  assert.notEqual(value.type, "discriminated_scalar");
  assert.ok(plain.discriminators.every((entry) => entry.branches.every((branch) => branch.member_types === undefined)));
});

test("refuses a reference that names no definition, wherever a shape is read from it", () => {
  const generate = (extra, extraDefinitions = {}) => generateContract({ definitions: { ...definitions, ...extraDefinitions }, operation: operation(extra), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  assert.throws(() => generate({ responses: { 200: { schema: { $ref: "#/definitions/y.Items" } } } }), /#\/definitions\/y\.Items names no definition of the spec/u);
  assert.throws(() => generate({ responses: { 200: { schema: { $ref: "#/definitions/x.List" } } } }, { "x.List": { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/upstream.x.Item" } } } } }), /#\/definitions\/upstream\.x\.Item names no definition of the spec/u);
  assert.throws(() => generate({ parameters: [{ in: "body", name: "body", schema: { $ref: "#/definitions/x.Missing" } }], responses: { 200: {} } }), /#\/definitions\/x\.Missing names no definition of the spec/u);
  assert.throws(() => generate({ responses: { 200: { schema: { $ref: "#/definitions/x.Holder" } } } }, { "x.Holder": { type: "object", properties: { kind: { $ref: "#/definitions/x.NoKind" } } } }), /#\/definitions\/x\.NoKind names no definition of the spec/u);
});

const scopedShapes = {
  "x.Connection": { type: "object", discriminator: "mode", required: ["mode"], properties: { mode: { type: "string" } } },
  "x.Cloud": { allOf: [{ $ref: "#/definitions/x.Connection" }], "x-ms-discriminator-value": "Cloud", required: ["auth"], properties: { auth: { $ref: "#/definitions/x.Auth" } } },
  "x.Edge": { allOf: [{ $ref: "#/definitions/x.Connection" }], "x-ms-discriminator-value": "Edge", properties: { auth: { $ref: "#/definitions/x.Auth" } } },
  "x.Local": { allOf: [{ $ref: "#/definitions/x.Connection" }], "x-ms-discriminator-value": "Local", properties: { folder: { type: "string" } } },
  "x.Auth": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" } } },
  "x.Basic": { allOf: [{ $ref: "#/definitions/x.Auth" }], "x-ms-discriminator-value": "Basic", required: ["password"], properties: { username: { type: "string" }, password: { type: "string", "x-spotultra-sensitivity": { kind: "credential", when: "always" } } } },
  "x.Token": { allOf: [{ $ref: "#/definitions/x.Auth" }], "x-ms-discriminator-value": "Token", properties: { token: { type: "string" } } },
};

function requestBody(shapes, schema) {
  return generateContract({ definitions: shapes, operation: operation({ parameters: [{ in: "body", name: "body", required: true, schema: { $ref: schema } }], responses: { 201: {} } }), method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract }).body;
}

test("keeps a discriminator nested in subtypes once, scoped to every enclosing value whose branch holds it, right after the enclosing one", () => {
  const body = requestBody(scopedShapes, "#/definitions/x.Connection");
  assert.deepEqual(body.discriminators.map((entry) => Object.keys(entry)), [["path", "ownership", "branches"], ["path", "ownership", "scope", "branches"]]);
  assert.deepEqual(body.discriminators[1].scope, { path: "mode", values: ["Cloud", "Edge"] });
  assert.deepEqual(body.discriminators[1].branches, [
    { value: "Basic", members: ["auth.username", "auth.password"], required: ["auth.password"] },
    { value: "Token", members: ["auth.token"], required: [] },
  ]);
  assert.deepEqual(body.members.map((member) => member.name), ["mode", "auth.kind", "auth.username", "auth.password", "auth.token", "folder"]);
  assert.equal(body.required_wrappers, undefined);
  const response = generateContract({ definitions: scopedShapes, operation: operation({ responses: { 200: { schema: { $ref: "#/definitions/x.Connection" } } } }), method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract }).response.variants[0];
  assert.deepEqual(response.discriminators[1], { path: "auth.kind", ownership: "derived", scope: { path: "mode", values: ["Cloud", "Edge"] }, branches: body.discriminators[1].branches });
});

test("carries the member annotations the config names onto a nested branch member", () => {
  const password = requestBody(scopedShapes, "#/definitions/x.Connection").members.find((member) => member.name === "auth.password");
  assert.deepEqual(password, { name: "auth.password", type: "string", required: false, sensitivity: { kind: "credential", when: "always" } });
});

test("keeps a branch member's enum, lifts it onto a member another branch adds plain, and drops it where branches disagree", () => {
  const shapes = {
    "x.Shape": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" } } },
    "x.A": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "A", properties: { level: { type: "string" }, mode: { type: "string", enum: ["X", "Y"] } } },
    "x.B": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "B", properties: { level: { $ref: "#/definitions/x.Level" }, mode: { type: "string", enum: ["Z"] } } },
    "x.C": { allOf: [{ $ref: "#/definitions/x.Shape" }], "x-ms-discriminator-value": "C", properties: { size: { $ref: "#/definitions/x.Level" } } },
    "x.Level": { type: "string", enum: ["Low", "High"], "x-ms-enum": { name: "Level", modelAsString: true } },
  };
  const members = requestBody(shapes, "#/definitions/x.Shape").members;
  const named = (name) => members.find((member) => member.name === name);
  assert.deepEqual(named("level").enum, { values: ["Low", "High"], closed: true, type: "string", definition: "x.Level" });
  assert.deepEqual(named("size").enum, { values: ["Low", "High"], closed: true, type: "string", definition: "x.Level" });
  assert.equal(named("mode").enum, undefined);
});

const field = { type: "string" };
const listOf = (required, properties) => ({ type: "array", items: { type: "object", required, properties } });

function branchBlock(steps, presence) {
  const definitions = {
    "x.Node": { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string" } } },
    ...Object.fromEntries(steps.map((entry, position) => [`x.B${position}`, { allOf: [{ $ref: "#/definitions/x.Node" }], "x-ms-discriminator-value": `B${position}`, properties: { steps: entry } }])),
  };
  const schema = { $ref: "#/definitions/x.Node" };
  const request = presence === "required";
  const extra = request ? { parameters: [{ in: "body", name: "body", required: true, schema }], responses: { 200: {} } } : { responses: { 200: { schema } } };
  const contract = generateContract({ definitions, operation: operation(extra), method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract });
  return request ? contract.body : contract.response.variants[0];
}

const stepsOf = (block) => block.members.find((member) => member.name === "steps").items;
const branchSteps = (steps, presence) => stepsOf(branchBlock(steps, presence));
const orders = (entries) => entries.length < 2 ? [entries] : entries.flatMap((entry, position) => orders(entries.filter((_, other) => other !== position)).map((rest) => [entry, ...rest]));

const presences = ["required", "always_present"];

test("asks of an element that several branches list under one name only what every branch asks, at every depth", () => {
  const first = listOf(["column", "span", "parts"], { column: field, span: field, level: { type: "string", enum: ["Low"] }, mode: { type: "string", enum: ["X"] }, id: { type: "string", format: "uuid", maxLength: 5 }, parts: listOf(["name", "size"], { name: field, size: field }) });
  const second = listOf(["column", "alias", "parts"], { column: field, alias: { type: "string", nullable: true }, level: field, mode: { type: "string", enum: ["X"] }, id: { type: "string", format: "uuid" }, parts: listOf(["name"], { name: field, size: field }) });
  for (const presence of presences) {
    const { members } = branchSteps([first, second], presence);
    const always = (list) => list.filter((member) => member[presence]).map((member) => member.name);
    const named = (name) => members.find((member) => member.name === name);
    assert.deepEqual(members.map((member) => member.name), ["column", "span", "level", "mode", "id", "parts", "alias"]);
    assert.deepEqual(always(members), ["column", "parts"]);
    assert.deepEqual(always(named("parts").items.members), ["name"]);
    assert.equal(named("level").enum, undefined);
    assert.deepEqual(named("mode").enum.values, ["X"]);
    assert.deepEqual([named("id").format, named("id").max_length], ["uuid", undefined]);
    assert.equal(named("alias").nullable, true);
    assert.deepEqual(always(branchSteps([first], presence).members), ["column", "span", "parts"]);
  }
});

test("describes a shared element the same way whatever the order of its branches", () => {
  const values = (...allowed) => listOf(["m"], { m: { type: "string", ...(allowed.length ? { enum: allowed } : {}) }, inner: listOf([], { n: { type: "string", ...(allowed.length ? { enum: allowed } : {}) } }) });
  const x = values("X");
  const y = values("Y");
  const free = values();
  const without = listOf([], { other: field });
  const sorted = (element) => ({ ...element, members: element.members.map((member) => member.items?.members ? { ...member, items: sorted(member.items) } : member).sort((left, right) => left.name < right.name ? -1 : 1) });
  for (const presence of presences) for (const [branches, kept] of [[[x, y, x], undefined], [[x, x, y], undefined], [[x, free, x], undefined], [[x, x, x], ["X"]], [[x, without, x], ["X"]], [[x, without, y], undefined]]) {
    const outcomes = orders(branches).map((order) => sorted(branchSteps(order, presence)));
    for (const outcome of outcomes) assert.deepEqual(outcome, outcomes[0]);
    const { members } = outcomes[0];
    assert.deepEqual(members.find((member) => member.name === "m").enum?.values, kept);
    assert.deepEqual(members.find((member) => member.name === "inner").items.members[0].enum?.values, kept);
  }
});

test("stops where branches give a member of a shared element different types or annotations", () => {
  const typed = (m) => listOf([], { m });
  const credential = { type: "string", "x-spotultra-sensitivity": { kind: "credential", when: "always" } };
  for (const presence of presences) {
    for (const order of [[typed(field), typed({ type: "integer" })], [typed({ type: "integer" }), typed(field)]]) assert.throws(() => branchSteps(order, presence), /Fabric member steps\[\]\.m: the branches that list it differ in type/);
    for (const order of [[typed(field), typed(credential)], [typed(credential), typed(field)]]) assert.throws(() => branchSteps(order, presence), /differ in sensitivity/);
  }
});

test("gives the elements of a response list by branch where branches hold scalars or lists of scalars of different types, whatever their order", () => {
  const list = (items) => ({ type: "array", maxItems: 9, items });
  const double = { type: "number", format: "double" };
  const branches = [
    [list(double), { type: "array", items: double }],
    [list({ type: "string", maxLength: 5 }), { type: "array", items: { type: "string" } }],
    [list(double), { type: "array", items: double }],
    [list({ type: "array", minItems: 2, items: double }), { type: "array", items: { type: "array", items: double } }],
  ];
  for (const order of orders(branches)) {
    const block = branchBlock(order.map(([steps]) => steps), "always_present");
    assert.deepEqual(stepsOf(block), { type: "discriminated_items" });
    assert.deepEqual(block.discriminators[0].branches.map((branch) => branch.member_types), order.map(([, typed]) => [{ path: "steps", ...typed }]));
  }
  const same = branchBlock([list(double), list(double)], "always_present");
  assert.deepEqual(stepsOf(same), double);
  assert.ok(same.discriminators[0].branches.every((branch) => branch.member_types === undefined));
});

test("stops where the elements differ in type and no branch can give them: in a request, with objects, and inside another shared element", () => {
  const texts = { type: "array", items: field };
  const numbers = { type: "array", items: { type: "number" } };
  const objects = listOf([], { m: field });
  for (const order of orders([texts, numbers])) {
    assert.throws(() => branchSteps(order, "required"), /Fabric request member steps\[\]: .* of the types number, string/);
    for (const presence of presences) assert.throws(() => branchSteps(order.map((inner) => listOf([], { inner })), presence), /member steps\[\]\.inner\[\]: .* of the types number, string/);
  }
  for (const order of orders([texts, objects, numbers])) assert.throws(() => branchSteps(order, "always_present"), /of the types number, object, string/);
});

test("uses configured enum, nullable and paging keys and defaults for missing types", () => {
  const rules = structuredClone(config.contract);
  Object.assign(rules.swagger, { enumExtension: "fixture-enum", modelAsString: "open", nullableKeys: ["nullableOne", "nullableTwo"], pageable: "pages", itemName: "itemsField", nextLinkName: "nextField" });
  rules.defaultTypes = { root: "integer", member: "boolean", item: "number", header: "integer" };
  const fields = { type: "object", properties: {
    kind: { enum: ["A", "B"], "fixture-enum": { open: true }, nullableOne: true },
    items: { type: "array", items: {}, nullableTwo: true }, next: { type: "string" },
  } };
  const doc = generateContract({ definitions: {}, method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules,
    operation: operation({ pages: { itemsField: "items", nextField: "next" }, responses: {
      200: { schema: fields, headers: { Version: {} } }, 201: { schema: {} }, 203: { schema: { type: "array" } },
    } }),
  });
  const [record, unknown, array] = doc.response.variants;
  assert.equal(record.headers.members[0].type, "integer");
  assert.equal(record.members[0].type, "boolean");
  assert.equal(record.members[0].enum.closed, false);
  assert.equal(record.members[0].nullable, true);
  assert.equal(record.members[1].nullable, true);
  assert.equal(record.members[1].items.type, "number");
  assert.equal(unknown.root.type, "integer");
  assert.deepEqual(array.root, { type: "array", items: { type: "number" } });
  assert.deepEqual(record.pagination, { collection_path: "items", continuation_uri_path: "next" });
});

test("carries minProperties to a request body root and to array elements, through allOf, and not to responses", () => {
  const defs = {
    "y.Update": { type: "object", minProperties: 1, properties: { displayName: { type: "string" }, description: { type: "string" }, items: { type: "array", items: { $ref: "#/definitions/y.Pick" } } } },
    "y.Identifier": { type: "object", minProperties: 1, properties: { objectId: { type: "string" }, logicalId: { type: "string" } } },
    "y.Pick": { type: "object", allOf: [{ $ref: "#/definitions/y.Identifier" }], properties: { selectedFiles: { type: "array", items: { type: "string" } } } },
    "y.Read": { type: "object", minProperties: 1, properties: { id: { type: "string" }, items: { type: "array", items: { $ref: "#/definitions/y.Identifier" } } } },
  };
  const contract = generateContract({
    definitions: defs,
    operation: operation({ parameters: [{ in: "body", name: "update", required: true, schema: { $ref: "#/definitions/y.Update" } }], responses: { 200: { schema: { $ref: "#/definitions/y.Read" } } } }),
    method: "patch", plane: "Fabric", id: "9", executionIdentity: "either", rules: config.contract,
  });
  assert.deepEqual(contract.body.root, { type: "object", min_properties: 1 });
  assert.equal(contract.body.members.find((member) => member.name === "items").items.min_properties, 1);
  const [variant] = contract.response.variants;
  assert.deepEqual(variant.root, { type: "object" });
  assert.equal(variant.members.find((member) => member.name === "items").items.min_properties, undefined);
});

test("refuses minProperties on a request object whose members are flattened, rather than dropping it", () => {
  const defs = {
    "z.Request": { type: "object", properties: { target: { $ref: "#/definitions/z.Target" } } },
    "z.Target": { type: "object", minProperties: 1, properties: { a: { type: "string" }, b: { type: "string" } } },
  };
  assert.throws(() => generateContract({
    definitions: defs,
    operation: operation({ parameters: [{ in: "body", name: "request", required: true, schema: { $ref: "#/definitions/z.Request" } }], responses: { 200: {} } }),
    method: "post", plane: "Fabric", id: "9", executionIdentity: "either", rules: config.contract,
  }), /Fabric request member target: minProperties sits on an object whose members are flattened/);
});
