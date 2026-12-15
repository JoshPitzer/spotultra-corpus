import assert from "node:assert/strict";
import test from "node:test";
import { loadCorpus } from "../src/corpus.mjs";
import { longRunningPolicies } from "../src/contracts/long-running.mjs";
import { build } from "../src/build.mjs";

test("every long-running producer resolves its state and any result through the shared policy", () => {
  const corpus = loadCorpus();
  assert.deepEqual(longRunningPolicies(corpus), []);
  const lifecycle = [...corpus.operations.values()].flatMap(op => op.contract.response.variants.map(v => v.lifecycle)).filter(v => v.kind === "fabric_core_lro");
  assert.ok(lifecycle.some(v => v.result_status === 201));
  assert.ok(lifecycle.some(v => v.result_status === 200));
  assert.ok(lifecycle.some(v => v.result_status === undefined));
});

test("invalid tracking references, states and result mappings prevent publication", () => {
  const corpus = loadCorpus();
  const original = corpus.policies;
  for (const [field, value, reason] of [
    ["status_operation", "fabric/9999999", "invalid status or result read"],
    ["result_operation", "fabric/91", "invalid status or result read"],
    ["operation_id_header", "x-unknown", "operation ID header"],
    ["state_path", "missing", "status member"],
    ["failed_values", ["Failed", "Running"], "overlapping"],
    ["pending_values", ["Running"], "enum"],
    ["result_status_aliases", {}, "result status aliases"],
    ["result_status_aliases", { "404": 201 }, "result status aliases"],
    ["transient_result_statuses", [200], "transient result statuses"],
    ["extra", true, "invalid lifecycle policy shape"],
  ]) {
    corpus.policies = structuredClone(original);
    corpus.policies.fabric_core_lro[field] = value;
    assert.ok(longRunningPolicies(corpus).some(p => p.includes(reason)), field);
  }
  const outcome = build(corpus, () => assert.fail("invalid policy must block writes"));
  assert.ok(outcome.problems.length);
});

test("an incompatible polling endpoint or unclassified enum member fails the lifecycle check", () => {
  const corpus = loadCorpus();
  const status = corpus.operations.get(corpus.policies.fabric_core_lro.status_operation).contract;
  status.method = "POST";
  assert.match(longRunningPolicies(corpus).join(" "), /invalid status or result read/);
  status.method = "GET";
  const ref = status.response.variants[0].members.find(m => m.name === "status").enum_ref;
  corpus.enums.set(ref, { values: ["Running", "Succeeded", "Failed", "UnknownState"] });
  assert.match(longRunningPolicies(corpus).join(" "), /status member and its enum/);
});
