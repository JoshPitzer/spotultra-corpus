import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkJobExecution } from "../job-execution.mjs";

const doc = JSON.parse(readFileSync(join(repositoryRoot, "fabric-job-execution.json")));
test("the CLI uses typed notebook strings and plain pipeline arguments with the six scheduler states", () => {
  assert.deepEqual(checkJobExecution(), { jobTypes: 2, states: 6 });
  assert.deepEqual(doc.job_types, { Notebook: { job_type: "RunNotebook", parameter_type: "string" }, DataPipeline: { job_type: "Pipeline", parameter_type: null } });
  assert.deepEqual(doc.execution, { parameters: "parameters", type: "type", value: "value" });
  assert.deepEqual(doc.instance, { id: "id", start: "startTimeUtc", failure_message: "failureReason.message", unqualified_start_suffix: "Z" });
});

test("invalid mappings and attempts to override lifecycle decisions are rejected", () => {
  for (const change of [
    p => { p.pending_values = []; },
    p => { delete p.job_types.Notebook; },
    p => { p.job_types.New = p.job_types.DataPipeline; },
    p => { p.job_types.Notebook.job_type = "runNotebook"; },
    p => { p.job_types.Notebook.job_type = "Pipeline"; },
    p => { p.job_types.Notebook.parameter_type = 1; },
    p => { p.execution.type = p.execution.value; },
    p => { p.execution.parameters = "__proto__"; },
    p => { p.instance.id = "missing"; },
    p => { p.instance.start = p.instance.id; },
    p => { p.instance.failure_message = "failureReason.bad"; },
    p => { p.instance.unqualified_start_suffix = "-06:00"; },
  ]) {
    const copy = structuredClone(doc);
    change(copy);
    assert.throws(() => checkJobExecution(repositoryRoot, copy), /job/i, String(change));
  }
});

test("the job contract must track the bound reads with complete and disjoint classifications", t => {
  const root = mkdtempSync(join(tmpdir(), "job-execution-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = n => "fabric/" + n + "/operation-contract/operation-contract.json";
  for (const path of ["cli-operation-bindings.json", "fabric-job-execution.json", ...[367,368,370].map(file),
    "fabric/370/operation-contract/operation-contract-value-source.json", "enum/46/enum.json"]) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    copyFileSync(join(repositoryRoot, path), join(root, path));
  }
  assert.equal(checkJobExecution(root).states, 6);
  const path = join(root, file(370));
  const source = JSON.parse(readFileSync(path));
  for (const change of [
    r => { r.spotultra_id = "367"; },
    r => { r.completion.pending_values.push("Failed"); },
    r => { r.completion.succeeded_values.pop(); },
    r => { r.completion.path = "response:missing"; },
  ]) {
    const bad = structuredClone(source);
    change(bad.response.variants[0].lifecycle.reads.find(read => read.disposition === "poll"));
    writeFileSync(path, JSON.stringify(bad));
    assert.throws(() => checkJobExecution(root), /job/i);
  }
});
