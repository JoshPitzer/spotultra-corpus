import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { codes, HOST, fixture } from "./support/fixture.mjs";

const text = (name) => ({ name, type: "string" });
const uuid = (name) => ({ name, type: "string", format: "uuid" });
const records = (name, members) => ({ name, type: "array", items: { type: "object", members } });
const reason = "The fixture's records are told apart by the member this ruling names. Unknown: whether that member repeats. Settles it: a read with two records of one code.";

function withReport(parts, members, rulings = []) {
  const path = "/v1/report";
  parts.contracts[30] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "30", operation: "Get Report", host: HOST, method: "GET", path,
    response: { variants: [{ status: 200, members }] },
  };
  parts.spec.paths[path] = { get: { "x-spotultra-spotultra-id": "30", "x-spotultra-plane": "Fabric", parameters: [] } };
  parts.rulings.list_names.push(...rulings.map((row, index) => ({ id: `L-TEST-REPORT-${index}`, operation: "fabric/30", reason, ...row })));
}

function build(t, members, rulings) {
  const corpus = fixture({ change: (parts) => withReport(parts, members, rulings) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  return { result, lists: () => JSON.parse(readFileSync(corpus.derived("30"), "utf8")).lists };
}

test("declares every collection of a response, though no input or condition reads it", (t) => {
  const { result, lists } = build(t, [records("gadgets", [uuid("id"), text("displayName")]), records("gears", [uuid("id"), text("displayName")]), records("errors", [text("code")])]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(lists().map((list) => [list.records, list.key]), [["response:gadgets[]", ["response:gadgets[].id"]], ["response:gears[]", ["response:gears[].id"]]]);
});

test("a collection whose records have no id is declared once a ruling settles its key", (t) => {
  const members = [records("gears", [text("code")])];
  const unsettled = build(t, members);
  assert.deepEqual(codes(unsettled.result), ["list_key_unsettled"]);
  const settled = build(t, members, [{ records: "response:gears[]", key: null, name: "code" }]);
  assert.equal(settled.result.status, 0, settled.result.stdout + settled.result.stderr);
  assert.deepEqual(settled.lists().map((list) => [list.records, list.key, list.name]), [["response:gears[]", null, "response:gears[].code"]]);
});

test("an array beside other values is a list only where a ruling declares it", (t) => {
  const members = [text("state"), records("gears", [uuid("id"), text("displayName")])];
  const plain = build(t, members);
  assert.equal(plain.result.status, 0, plain.result.stdout + plain.result.stderr);
  assert.equal(plain.lists(), undefined);
  const ruled = build(t, members, [{ records: "response:gears[]", key: ["id"], name: "displayName" }]);
  assert.equal(ruled.result.status, 0, ruled.result.stdout + ruled.result.stderr);
  assert.deepEqual(ruled.lists().map((list) => list.records), ["response:gears[]"]);
});
