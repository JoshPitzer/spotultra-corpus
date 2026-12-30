import assert from "node:assert/strict";
import test from "node:test";
import { build } from "../src/build.mjs";
import { check } from "../src/check.mjs";
import { loadCorpus } from "../src/corpus.mjs";
import { deriveTracking } from "../src/rules/derive.mjs";

test("only opted-in writes recover, using their own scoped tracking bindings", () => {
  const corpus = loadCorpus();
  const { annotations, problems } = deriveTracking(corpus);
  assert.deepEqual(problems, []);
  const enabled = [];
  for (const [key, { lifecycles }] of annotations) {
    for (const [status, lifecycle] of Object.entries(lifecycles)) {
      if (!lifecycle.read?.recover_uncertain_write) continue;
      const { read } = lifecycle;
      enabled.push([key, status, read.spotultra_id]);
      assert.deepEqual(read.bindings.at(-1), { from: "response_header:requestid", to: "path:refreshId" });
    }
  }
  assert.deepEqual(enabled.sort(), [["power-bi/111", "202", "113"], ["power-bi/184", "202", "186"]]);
  const producer = corpus.operations.get("power-bi/184");
  delete producer.contract.response.variants[0].lifecycle.read.recover_uncertain_write;
  assert.ok(check(corpus).problems.some(p => p.includes("JT-REFRESH-GROUP") && p.includes("contract")));
});

test("unsafe recovery rulings block generation before the source copy is written", () => {
  for (const change of [
    rule => { rule.recover_uncertain_write = "true"; },
    rule => { delete rule.location; },
    rule => { rule.handle.from = "response_header:location"; },
    (_rule, read) => { read.method = "HEAD"; },
    (_rule, read) => { read.host = "example.invalid"; },
    (_rule, read) => { delete read.path_parameters.members.at(-1).format; },
    (_rule, read) => { read.path_parameters.members.shift(); },
    (_rule, _read, producer) => { producer.method = "GET"; },
  ]) {
    const corpus = loadCorpus();
    const rule = corpus.rulings.rules.find(row => row.id === "JT-REFRESH-GROUP");
    change(rule, corpus.operations.get(rule.read).contract, corpus.operations.get(rule.producer).contract);
    const result = build(corpus, () => assert.fail("unsafe recovery must not publish"));
    assert.ok(result.problems.some(p => p.includes("JT-REFRESH-GROUP") && p.includes("UUID")), JSON.stringify(result));
  }
});

test("a stated poll delay reaches the start and its own status read, and one that is not a whole number of seconds is refused", () => {
  const corpus = loadCorpus();
  const rule = corpus.rulings.rules.find((row) => row.id === "JT-REFRESH-GROUP");
  const read = (key) => deriveTracking(corpus).annotations.get(key).lifecycles["202"].read;
  assert.deepEqual([rule.producer, rule.read].map((key) => read(key).poll_delay_seconds), [rule.poll_delay_seconds, rule.poll_delay_seconds]);
  for (const delay of [0, -5, 1.5, "15", null]) {
    rule.poll_delay_seconds = delay;
    assert.ok(deriveTracking(corpus).problems.some((problem) => problem.includes("JT-REFRESH-GROUP") && problem.includes("poll delay")), String(delay));
  }
});
