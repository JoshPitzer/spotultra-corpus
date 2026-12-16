import assert from "node:assert/strict";
import test from "node:test";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { loadCorpus } from "../src/corpus.mjs";
import { longRunningPolicies } from "../src/contracts/long-running.mjs";
import { build } from "../src/build.mjs";

test("every long-running producer resolves its state and any result through the tracking reads", () => {
  const corpus = loadCorpus();
  assert.deepEqual(longRunningPolicies(corpus), []);
  const lifecycle = [...corpus.operations.values()].flatMap(op => op.contract.response.variants.map(v => v.lifecycle)).filter(v => v.kind === "fabric_core_lro");
  assert.ok(lifecycle.some(v => v.result_status === 201));
  assert.ok(lifecycle.some(v => v.result_status === 200));
  assert.ok(lifecycle.some(v => v.result_status === undefined));
});

const annotation = "x-spotultra-lifecycle-tracking";

function setTracking(operation, tracking) {
  operation.contract.lifecycle_tracking = tracking;
  operation.found.operation[annotation] = structuredClone(tracking);
}

test("status and result declarations regenerate from the owning operation annotations", () => {
  const corpus = loadCorpus();
  for (const [key, role] of [["fabric/91", "status"], ["fabric/92", "result"]]) {
    const { found, spec, id, plane, contract } = corpus.operations.get(key);
    const generated = generateContract({
      definitions: corpus.specs.get(spec).definitions, operation: found.operation, method: found.method,
      plane, id, executionIdentity: contract.execution_identity, rules: corpus.config.contract,
    });
    assert.equal(contract.lifecycle_tracking.role, role);
    assert.deepEqual(generated.lifecycle_tracking, contract.lifecycle_tracking);
    assert.deepEqual(found.operation[annotation], contract.lifecycle_tracking);
  }
});

test("each role must be present exactly once and match its source", () => {
  const corpus = loadCorpus();
  for (const key of ["fabric/91", "fabric/92"]) {
    const owner = corpus.operations.get(key);
    const other = corpus.operations.get("fabric/113");
    const tracking = owner.contract.lifecycle_tracking;
    delete owner.found.operation[annotation];
    assert.match(longRunningPolicies(corpus).join(" "), /differs from x-spotultra-lifecycle-tracking/);
    delete owner.contract.lifecycle_tracking;
    assert.ok(longRunningPolicies(corpus).includes("Missing fabric_core_lro " + tracking.role + " read"));
    setTracking(owner, tracking);
    setTracking(other, tracking);
    assert.ok(longRunningPolicies(corpus).some(p => p.includes("duplicate fabric_core_lro " + tracking.role + " read")));
    delete other.contract.lifecycle_tracking;
    assert.match(longRunningPolicies(corpus).join(" "), /differs from x-spotultra-lifecycle-tracking/);
    delete other.found.operation[annotation];
  }
});

test("invalid tracking references, states and result mappings prevent publication", () => {
  const corpus = loadCorpus();
  for (const [key, field, value, reason] of [
    ["fabric/91", "kind", "unknown", "invalid lifecycle policy shape"],
    ["fabric/92", "role", "other", "invalid lifecycle policy shape"],
    ["fabric/91", "operation_id_header", "x-unknown", "operation ID header"],
    ["fabric/91", "state_path", "missing", "status member"],
    ["fabric/91", "failed_values", ["Failed", "Running"], "overlapping"],
    ["fabric/91", "pending_values", ["Running"], "enum"],
    ["fabric/92", "result_status_aliases", {}, "result status aliases"],
    ["fabric/92", "result_status_aliases", { "404": 201 }, "result status aliases"],
    ["fabric/92", "transient_result_statuses", [200], "transient result statuses"],
    ["fabric/91", "extra", true, "invalid lifecycle policy shape"],
  ]) {
    const owner = corpus.operations.get(key);
    const original = owner.contract.lifecycle_tracking;
    setTracking(owner, { ...original, [field]: value });
    assert.ok(longRunningPolicies(corpus).some(p => p.includes(reason)), field);
    setTracking(owner, original);
  }
  const status = corpus.operations.get("fabric/91");
  const result = corpus.operations.get("fabric/92");
  result.contract.path = status.contract.path;
  assert.match(longRunningPolicies(corpus).join(" "), /invalid status or result read/);
  const outcome = build(corpus, () => assert.fail("invalid policy must block writes"));
  assert.ok(outcome.problems.some(p => p.includes("invalid status or result read")));
});

test("an incompatible polling endpoint or unclassified enum member fails the lifecycle check", () => {
  const corpus = loadCorpus();
  const status = corpus.operations.get("fabric/91").contract;
  status.method = "POST";
  assert.match(longRunningPolicies(corpus).join(" "), /invalid status or result read/);
  status.method = "GET";
  const ref = status.response.variants[0].members.find(m => m.name === "status").enum_ref;
  corpus.enums.set(ref, { values: ["Running", "Succeeded", "Failed", "UnknownState"] });
  assert.match(longRunningPolicies(corpus).join(" "), /status member and its enum/);
});
