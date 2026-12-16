import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, removePath, sourceSpec } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const file = (key) => key + "/operation-contract/operation-contract.json";
const change = (key, values) => (root) => editJson(root, file(key), (old) => ({ ...old, ...values }));
const codes = (edit) => codesOf(checkFixture("routing", edit));

describe("contract routing", () => {
  it("accepts plain, release and conditional operations", () => assert.deepEqual(codes(), []));

  it("rejects an unindexed contract and an indexed operation without its contract", () => {
    assert.ok(codes((root) => editJson(root, "index.json", (index) => {
      delete index.ids.fabric["2"];
      return index;
    })).includes("routing_operation_unknown"));
    assert.deepEqual(codes((root) => removePath(root, file("power-bi/1"))), ["routing_operation_unreachable"]);
  });

  it("rejects a repeated identity, unknown plane, missing method or missing path", () => {
    for (const edit of [{ spotultra_id: "1" }, { plane: "Other" }, { method: undefined }, { path: undefined }]) {
      assert.ok(codes(change("fabric/2", edit)).includes("routing_operation_unreachable"));
    }
  });

  it("compares method and path with the independent operation in the source", () => {
    for (const edit of [{ method: "PUT" }, { path: "/other" }]) {
      assert.deepEqual(codes(change("power-bi/1", edit)), ["routing_route_mismatch"]);
    }
    assert.ok(codes((root) => editJson(root, sourceSpec, (spec) => {
      spec.paths["/other"] = spec.paths["/v1/things"];
      return spec;
    })).includes("routing_route_mismatch"));
  });

  it("rejects missing, ambiguous, misplaced and malformed flags", () => {
    for (const selector of [undefined, null, {}, { flag: "beta", value: true }, { flag: "other", value: "true" },
      { flag: "beta", value: null }, { flag: "beta", value: "true", conditions: [] }]) {
      assert.ok(codes(change("fabric/2", { selector })).includes("routing_selector_invalid"));
    }
    assert.deepEqual(codes(change("power-bi/1", { selector: { conditions: [] } })), ["routing_selector_invalid"]);
    assert.deepEqual(codes((root) => {
      for (const key of ["fabric/1", "fabric/2"]) change(key, { selector: { flag: "beta", value: null }, query_parameters: undefined })(root);
    }), ["routing_route_duplicate"]);
  });

  it("requires valid locations, operators and values consistent with request members", () => {
    const valid = { location: "query", name: "resource", operator: "equals", value: "filesystem" };
    for (const conditions of [null, [null], [valid, valid], [{ ...valid, location: "body" }], [{ ...valid, operator: "unknown" }],
      [{ ...valid, value: "other" }], [{ ...valid, value: undefined }], [{ ...valid, operator: "absent" }],
      [{ ...valid, operator: "absent", value: undefined }], [{ name: "missing", location: "query", operator: "present" }]]) {
      assert.ok(codes(change("onelake/2", { selector: { conditions } })).includes("routing_selector_invalid"));
    }
  });

  it("rejects selectors which overlap on a shared method and path", () => {
    assert.deepEqual(codes(change("onelake/1", {
      selector: { conditions: [] }, query_parameters: { members: [{ name: "resource", required: false }] },
    })), ["routing_route_duplicate"]);
  });
});
