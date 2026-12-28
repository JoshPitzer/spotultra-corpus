import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { build } from "../src/build.mjs";
import { check } from "../src/check.mjs";
import { settings } from "../src/config.mjs";
import { loadCorpus } from "../src/corpus.mjs";

const corpus = () => loadCorpus();
const accepted = (loaded) => loaded.config.contract.vocabulary.acceptedStatus;
const annotation = (loaded) => loaded.config.contract.trackingAnnotation;
const variantOf = (operation, status) => operation.contract.response.variants.find((variant) => variant.status === status);
const matching = (outcome, pattern) => [...outcome.problems, ...outcome.review].filter((line) => pattern.test(line));
const cli = fileURLToPath(new URL("../cli.mjs", import.meta.url));

test("the committed corpus is in step: every rule is valid, written into its spec copy and its contract, and every other answer that can say work remains is reviewed", () => {
  const outcome = check(corpus());
  assert.deepEqual(outcome.problems, []);
  assert.deepEqual(outcome.review, []);
  assert.equal(outcome.tracked.length, 19);
  assert.deepEqual(build(corpus(), () => assert.fail("a build of the committed corpus writes nothing")).written, []);
});

test("every answer under a review exception is listed as unresolved, and nothing else is", () => {
  assert.deepEqual(check(corpus()).unresolved, []);
  const loaded = corpus();
  loaded.rulings.exceptions.find((exception) => exception.id === "JX-ML-DEFAULT-VERSION").disposition = settings.unresolvedDispositions[0];
  const reviewed = loaded.rulings.exceptions.filter((exception) => settings.unresolvedDispositions.includes(exception.disposition)).flatMap((exception) => exception.answers);
  const { unresolved } = check(loaded);
  assert.equal(unresolved.length, reviewed.length);
  assert.ok(unresolved.some((line) => line.includes("fabric/481 200")));
  assert.ok(!unresolved.some((line) => line.includes("fabric/485 200")));
});

test("an activation state such as Activating or Deactivating is a signal: without its exception the answer goes to review", () => {
  const loaded = corpus();
  loaded.rulings.exceptions = loaded.rulings.exceptions.filter((exception) => exception.id !== "JX-ML-VERSION-SCALE");
  assert.match(check(loaded).review.find((line) => line.startsWith("fabric/485:")), /member status \(Activating, Deactivating\)/u);
});

test("the command line exits 0 on the committed corpus and 2 on an unknown mode", () => {
  const passed = spawnSync(process.execPath, [cli, settings.cli.modes.check], { encoding: "utf8" });
  assert.equal(passed.status, 0, passed.stderr);
  assert.equal(JSON.parse(passed.stdout).tracked, 19);
  const refused = spawnSync(process.execPath, [cli, "unknown"], { encoding: "utf8" });
  assert.equal(refused.status, 2);
  assert.equal(refused.stderr.trim(), settings.cli.usage);
});

test("a lost binding in a contract is caught", () => {
  const loaded = corpus();
  variantOf(loaded.operations.get("power-bi/207"), accepted(loaded)).lifecycle.read.bindings.pop();
  assert.equal(matching(check(loaded), /JT-EXPORT-GROUP: power-bi\/207 contract 202 lifecycle differs/u).length, 1);
});

test("a lost binding in a spec copy annotation is caught", () => {
  const loaded = corpus();
  loaded.operations.get("power-bi/184").found.operation[annotation(loaded)][accepted(loaded)].read.bindings.shift();
  assert.equal(matching(check(loaded), /JT-REFRESH-GROUP: power-bi\/184 spec copy x-spotultra-tracking differs/u).length, 1);
});

test("a status read that becomes a write, or loses the state a rule names, is a contradiction", () => {
  const loaded = corpus();
  loaded.operations.get("power-bi/260").contract.method = "POST";
  for (const variant of loaded.operations.get("power-bi/197").contract.response.variants) variant.members = variant.members.filter((member) => member.name !== "importState");
  const outcome = check(loaded);
  assert.equal(matching(outcome, /JT-PBI-DEPLOY: power-bi\/260 is not a GET or HEAD/u).length, 1);
  assert.equal(matching(outcome, /JT-IMPORT-GROUP: power-bi\/197 200 has no response:importState/u).length, 1);
});

test("a producer whose 202 loses its handle, or that becomes long-running upstream, is a contradiction", () => {
  const loaded = corpus();
  const exportAnswer = variantOf(loaded.operations.get("power-bi/280"), accepted(loaded));
  exportAnswer.members = exportAnswer.members.filter((member) => member.name !== "id");
  loaded.operations.get("power-bi/61").found.operation["x-ms-long-running-operation"] = true;
  const outcome = check(loaded);
  assert.equal(matching(outcome, /JT-EXPORT-MYORG: power-bi\/280 202 has no response:id/u).length, 1);
  assert.equal(matching(outcome, /JT-SCAN: power-bi\/61 is marked long-running upstream/u).length, 1);
});

test("hole a: a state value where the state member has no enum must be stated in the rule's evidence", () => {
  const loaded = corpus();
  const scan = loaded.rulings.rules.find((rule) => rule.id === "JT-SCAN");
  scan.completion.failed_values = ["Exploded"];
  scan.completion.pending_values = [...scan.completion.pending_values, "Running"];
  const outcome = check(loaded);
  assert.equal(matching(outcome, /JT-SCAN: power-bi\/64 response:status has no enum, and the evidence does not state the value Exploded/u).length, 1);
  assert.equal(matching(outcome, /JT-SCAN: power-bi\/64 response:status has no enum, and the evidence does not state the value Running/u).length, 1);
  assert.equal(matching(outcome, /the value (NotStarted|Succeeded)/u).length, 0);
});

test("hole b: a 202 whose only possible handle is a Location header goes to review naming it", () => {
  const loaded = corpus();
  loaded.rulings.exceptions = loaded.rulings.exceptions.filter((exception) => exception.id !== "JX-CAPACITY-ASSIGNMENT");
  const answer = variantOf(loaded.operations.get("fabric/153"), accepted(loaded));
  answer.headers = { members: [...(answer.headers?.members ?? []), { name: "location", type: "string", always_present: false }] };
  const line = check(loaded).review.find((entry) => entry.startsWith("fabric/153:"));
  assert.match(line, /possible job handle: header location\)$/u);
});

test("hole c: a spec copy that gains a success answer its contract lacks is caught before regenerate", () => {
  const loaded = corpus();
  const operation = loaded.operations.get("fabric/107");
  assert.equal(variantOf(operation, accepted(loaded)), undefined);
  operation.found.operation.responses[String(accepted(loaded))] = { description: "Request accepted." };
  assert.equal(matching(check(loaded), /fabric\/107: the spec copy answers 202, which the contract lacks; run update-operations regenerate/u).length, 1);
});

test("hole d: a hand-written tracking lifecycle with no rule and no reviewed source, or one that differs from its source, is caught", () => {
  const loaded = corpus();
  variantOf(loaded.operations.get("power-bi/91"), accepted(loaded)).lifecycle = structuredClone(variantOf(loaded.operations.get("power-bi/207"), accepted(loaded)).lifecycle);
  variantOf(loaded.operations.get("fabric/206"), accepted(loaded)).lifecycle.read.spotultra_id = "367";
  variantOf(loaded.operations.get("fabric/815"), accepted(loaded)).lifecycle.reads[0].completion.pending_values.push("Queued");
  delete loaded.operations.get("fabric/26").found.operation["x-ms-fabric-sdk-long-running-operation"];
  const outcome = check(loaded);
  assert.equal(matching(outcome, /power-bi\/91: the contract's 202 lifecycle is accepted_with_reconciliation_read with neither a rule nor the spec copy's x-spotultra-reconciliation-reads/u).length, 1);
  assert.equal(matching(outcome, /fabric\/206: the contract's 202 lifecycle differs from the spec copy's x-spotultra-reconciliation-reads at read 0/u).length, 1);
  assert.equal(matching(outcome, /fabric\/815: the contract's 202 lifecycle differs from the spec copy's x-spotultra-reconciliation-reads at read 0/u).length, 1);
  assert.equal(matching(outcome, /fabric\/26: the contract's 202 lifecycle is fabric_core_lro, but the spec copy is not marked long-running/u).length, 1);
});

test("hole d: a reviewed Fabric job read whose state value its read cannot give is a contradiction", () => {
  const loaded = corpus();
  const answer = variantOf(loaded.operations.get("fabric/815"), accepted(loaded));
  answer.lifecycle.reads[0].completion.failed_values.push("Exploded");
  loaded.operations.get("fabric/815").found.operation.responses[String(accepted(loaded))][settings.reconciliationAnnotation][0].completion.failed_values.push("Exploded");
  assert.equal(matching(check(loaded), /fabric\/815: fabric\/762 response:status has no value Exploded/u).length, 1);
});

test("hole d: an answer under an exception that gains a possible handle or a signal goes back to review", () => {
  const loaded = corpus();
  variantOf(loaded.operations.get("power-bi/230"), accepted(loaded)).members = [{ name: "id", type: "string", always_present: false }];
  const deleted = variantOf(loaded.operations.get("fabric/153"), accepted(loaded));
  deleted.headers = { members: [...(deleted.headers?.members ?? []), { name: "x-ms-continuation", type: "string", always_present: false }] };
  const outcome = check(loaded);
  assert.equal(matching(outcome, /JX-GOAL-REFRESH: power-bi\/230 202 now carries response:id, but its exception reviewed nothing; review it again/u).length, 1);
  assert.equal(matching(outcome, /JX-CAPACITY-ASSIGNMENT: fabric\/153 202 now carries response_header:x-ms-continuation, but its exception reviewed nothing; review it again/u).length, 1);
});

test("an answer that can say work remains, with neither a rule nor a reviewed exception, goes to review, naming a possible handle", () => {
  const loaded = corpus();
  loaded.rulings.exceptions = loaded.rulings.exceptions.filter((exception) => exception.id !== "JX-PUSH-DATASET");
  const outcome = check(loaded);
  assert.equal(outcome.review.filter((line) => /power-bi\/(91|161):/u.test(line)).length, 2);
  assert.match(outcome.review.find((line) => line.startsWith("power-bi/91:")), /possible job handle: a body id/u);
});

test("a rule without its reason, an unknown key, an unused exception and a tracked exception are refused", () => {
  const loaded = corpus();
  loaded.rulings.rules[0].reason = "";
  loaded.rulings.rules[1].extra = true;
  loaded.rulings.exceptions.push({ id: "JX-NONE", answers: [], disposition: "resource", reason: "An exception that names no answer at all." });
  loaded.rulings.exceptions.push({ id: "JX-TRACKED", answers: [{ operation: "power-bi/207", status: 202, signals: [] }], disposition: "resource", reason: "An exception for an answer a rule already tracks." });
  const outcome = check(loaded);
  for (const pattern of [/JT-EXPORT-GROUP: a rule needs its reason/u, /JT-EXPORT-MYORG: unknown keys extra/u, /JX-NONE: unused exception/u, /JX-TRACKED: power-bi\/207 202 has no answer left for an exception to settle/u]) assert.equal(matching(outcome, pattern).length, 1, String(pattern));
});

test("a write whose 200, 201 or 202 gains a state or header that can say work remains goes to review; a read with the same member does not", () => {
  const loaded = corpus();
  const pending = variantOf(loaded.operations.get("fabric/429"), 201).members.find((member) => member.name === "provisioningState");
  variantOf(loaded.operations.get("fabric/107"), 201).members.push({ ...pending, name: "state" });
  variantOf(loaded.operations.get("onelake/37"), 200).headers.members.push({ name: "x-ms-continuation", type: "string", always_present: false });
  variantOf(loaded.operations.get("fabric/350"), 200).members.push({ ...pending, name: "state" });
  const outcome = check(loaded);
  assert.equal(outcome.review.length, 2);
  assert.match(outcome.review.find((line) => line.startsWith("fabric/107:")), /a 201 answered terminal can say that work remains \(member state \(Deleting, Provisioning, Updating\)\)/u);
  assert.match(outcome.review.find((line) => line.startsWith("onelake/37:")), /a 200 answered terminal can say that work remains \(header x-ms-continuation\)/u);
});

test("a rule for a 200 or 201, a continuation, an initial state or a match that the contracts no longer carry is a contradiction", () => {
  const loaded = corpus();
  const created = variantOf(loaded.operations.get("fabric/429"), 201);
  created.members = created.members.filter((member) => member.name !== "provisioningState");
  const renamed = variantOf(loaded.operations.get("onelake/57"), 201);
  renamed.headers.members = renamed.headers.members.filter((member) => member.name !== "x-ms-continuation");
  const deleting = loaded.operations.get("onelake/42").contract;
  deleting.query_parameters.members = deleting.query_parameters.members.filter((member) => member.name !== "continuation");
  const properties = variantOf(loaded.operations.get("onelake/44"), 200);
  properties.headers.members = properties.headers.members.filter((member) => member.name !== "x-ms-copy-id");
  loaded.operations.get("power-bi/249").contract.response.variants = loaded.operations.get("power-bi/249").contract.response.variants.filter((variant) => variant.status !== 200);
  const outcome = check(loaded);
  for (const pattern of [/JT-MPE-READINESS: fabric\/429 201 has no response:provisioningState/u, /JT-PATH-RENAME: onelake\/57 201 has no header x-ms-continuation/u, /JT-PATH-DELETE: onelake\/42 takes no query:continuation/u, /JT-BLOB-COPY: onelake\/44 200 has no response_header:x-ms-copy-id/u, /JT-IMPORT: power-bi\/249 has no 200/u]) assert.ok(matching(outcome, pattern).length >= 1, String(pattern));
});

test("a contract whose 200 or 201 lifecycle no longer matches its rule is caught, status by status", () => {
  const loaded = corpus();
  variantOf(loaded.operations.get("onelake/42"), 200).lifecycle = { kind: "terminal" };
  delete variantOf(loaded.operations.get("onelake/18"), accepted(loaded)).lifecycle.read.match;
  const outcome = check(loaded);
  assert.equal(matching(outcome, /JT-PATH-DELETE: onelake\/42 contract 200 lifecycle differs/u).length, 1);
  assert.equal(matching(outcome, /JT-PATH-DELETE: onelake\/42 contract 202 lifecycle differs/u).length, 0);
  assert.equal(matching(outcome, /JT-BLOB-COPY: onelake\/18 contract 202 lifecycle differs/u).length, 1);
});

const fabricRead = (loaded, key) => {
  const operation = loaded.operations.get(key);
  const status = accepted(loaded);
  return { operation, read: variantOf(operation, status).lifecycle.read, source: operation.found.operation.responses[String(status)][settings.reconciliationAnnotation][0] };
};

test("a hand-written Fabric read whose binding is lost, comes from nothing the producer has, or is moved to another input, is caught even where contract and source agree", () => {
  for (const [change, pattern] of [
    [({ read, source }) => { read.bindings.pop(); source.bindings.pop(); }, /fabric\/206: fabric\/368 requires path:itemId, which no binding gives/u],
    [({ operation }) => { operation.contract.path_parameters.members.find((member) => member.name === "dataPipelineId").name = "renamedJobId"; }, /fabric\/206: its 202 gives no path:dataPipelineId for its read's binding/u],
    [({ read, source }) => { for (const entry of [read, source]) entry.bindings[0] = { from: "path:noSuchInput", to: entry.bindings[0].to }; }, /fabric\/206: its 202 gives no path:noSuchInput for its read's binding/u],
    [({ read, source }) => { for (const entry of [read, source]) entry.bindings[0] = { from: "path:dataPipelineId", to: entry.bindings[0].to }; }, /fabric\/206: its 202 read binds path:workspaceId from path:dataPipelineId, where the Location places path:workspaceId/u],
  ]) {
    const loaded = corpus();
    change(fabricRead(loaded, "fabric/206"));
    assert.equal(matching(check(loaded), pattern).length, 1, String(pattern));
  }
});

test("cancellation and job execution cannot exchange success states even when source and contract agree", () => {
  const loaded = corpus();
  const { read, source } = fabricRead(loaded, "fabric/369");
  const run = loaded.operations.get("fabric/370");
  const status = accepted(loaded);
  const runRead = variantOf(run, status).lifecycle.reads.find((entry) => entry.spotultra_id === "368");
  const runSource = run.found.operation.responses[String(status)][settings.reconciliationAnnotation].find((entry) => entry.disposition === "poll");
  for (const [cancel, start] of [[read, runRead], [source, runSource]]) {
    [cancel.completion, start.completion] = [start.completion, cancel.completion];
  }
  const outcome = check(loaded);
  assert.equal(matching(outcome, /fabric\/369: .*must count only Cancelled as successful cancellation/u).length, 1);
  assert.equal(matching(outcome, /fabric\/370: .*value Cancelled says the work failed/u).length, 1);
});

test("a state set that contradicts itself or leaves a value of its member unclassified is caught", () => {
  for (const [id, change, pattern] of [
    ["JT-EXPORT-GROUP", (completion) => { completion.pending_values = completion.pending_values.filter((value) => value !== "Running"); }, /JT-EXPORT-GROUP: power-bi\/212 response:status value Running is neither pending, succeeded, failed, ended nor named undecided/u],
    ["JT-EXPORT-GROUP", (completion) => { completion.succeeded_values = [...completion.succeeded_values, "NotStarted"]; }, /value NotStarted is in more than one of pending, succeeded, failed, ended and undecided/u],
    ["JT-PBI-DEPLOY", (completion) => { completion.succeeded_values = [...completion.succeeded_values, "Failed"]; completion.failed_values = []; }, /JT-PBI-DEPLOY: power-bi\/260 response:status value Failed says the work failed, but is not counted as failed/u],
    ["JT-PBI-DEPLOY", (completion) => { completion.failed_values = [...completion.failed_values, "Executing"]; completion.pending_values = ["NotStarted"]; }, /value Executing says work remains, but is counted as settled/u],
    ["JT-IMPORT", (completion) => { completion.pending_values = []; completion.succeeded_values = []; completion.failed_values = []; }, /JT-IMPORT: power-bi\/251 response:importState has no succeeded value/u],
    ["JT-IMPORT", (completion) => { completion.pending_values = []; }, /JT-IMPORT: power-bi\/251 response:importState has no pending value, and the read has no pending answer of its own/u],
  ]) {
    const loaded = corpus();
    change(loaded.rulings.rules.find((rule) => rule.id === id).completion);
    assert.ok(matching(check(loaded), pattern).length >= 1, String(pattern));
  }
});

test("a state that ends a job without deciding the request is in ended_values, and in no other set", () => {
  for (const [change, pattern] of [
    [(completion) => { delete completion.ended_values; }, /fabric\/369: fabric\/368 response:status value Completed is neither pending, succeeded, failed, ended nor named undecided/u],
    [(completion) => { completion.failed_values = [...completion.failed_values, "Completed"]; }, /fabric\/369: .* value Completed is in more than one of/u],
    [(completion) => { completion.ended_values = []; }, /fabric\/369: .* has an empty list of ended values/u],
    [(completion) => { completion.ended_values = [...completion.ended_values, "InProgress"]; completion.pending_values = ["NotStarted"]; }, /fabric\/369: .* value InProgress says work remains, but is counted as settled/u],
    [(completion) => { completion.ended_values = [...completion.ended_values, "Failed"]; completion.failed_values = ["Deduped"]; }, /fabric\/369: .* value Failed says the work failed, but is not counted as failed/u],
  ]) {
    const loaded = corpus();
    const { read, source } = fabricRead(loaded, "fabric/369");
    for (const { completion } of [read, source]) change(completion);
    assert.equal(matching(check(loaded), pattern).length, 1, String(pattern));
  }
});

test("an answer settled as complete must be terminal", () => {
  const loaded = corpus();
  variantOf(loaded.operations.get("onelake/17"), accepted(loaded)).lifecycle = { kind: "accepted_untrackable" };
  assert.equal(matching(check(loaded), /JX-COPY-SYNCHRONOUS: onelake\/17 202 is answered accepted_untrackable, which a complete exception does not settle/u).length, 1);
});

test("an enum's deprecated values are values of its member: a rule may name them, must classify them, and a pending one is still a signal", () => {
  const status = { document: "enum", id: 150, type: "string", closed: false, values: ["Failed", "NotStarted", "Succeeded", "Undefined"] };
  const deprecated = (...values) => values.map((value) => ({ value, reason: "test" }));
  const current = corpus();
  current.enums.set(150, status);
  assert.ok(matching(check(current), /JT-EXPORT-GROUP: power-bi\/212 response:status has no value Running/u).length >= 1);
  const moved = corpus();
  moved.enums.set(150, { ...status, deprecated_values: deprecated("Running", "Paused") });
  const outcome = check(moved);
  assert.equal(matching(outcome, /JT-EXPORT-GROUP: .* value Running/u).length, 0);
  assert.equal(matching(outcome, /JT-EXPORT-GROUP: power-bi\/212 response:status value Paused is neither pending, succeeded, failed, ended nor named undecided/u).length, 1);
  const signalled = corpus();
  signalled.enums.set(110, { document: "enum", id: 110, type: "string", closed: false, values: ["Failed", "Succeeded"], deprecated_values: deprecated("Deleting", "Provisioning", "Updating") });
  const pending = variantOf(signalled.operations.get("fabric/429"), 201).members.find((member) => member.name === "provisioningState");
  variantOf(signalled.operations.get("fabric/107"), 201).members.push({ ...pending, name: "state" });
  assert.match(check(signalled).review.find((line) => line.startsWith("fabric/107:")), /member state \(Deleting, Provisioning, Updating\)/u);
});
