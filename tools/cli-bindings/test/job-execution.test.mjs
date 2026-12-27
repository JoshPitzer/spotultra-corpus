import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { checkJobExecution } from "../job-execution.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const read = name => JSON.parse(readFileSync(join(repositoryRoot, name)));
const specPath = read(corpus.index).ids.fabric["370"].path;
const file = id => join("fabric", String(id), corpus.contract);
const source = join("fabric", "370", corpus.valueSource);
const find = (spec, id) => findOperation(spec, "Fabric", String(id), authoring.operationKeys);
const ids = [367, 368, 370];

test("the CLI uses typed notebook strings and plain pipeline arguments with the six scheduler states", () => {
  assert.deepEqual(checkJobExecution(), { jobTypes: 2, states: 6 });
  assert.deepEqual(read(file(370)).job, {
    role: "run",
    job_types: { Notebook: { job_type: "RunNotebook", parameter_type: "string" }, DataPipeline: { job_type: "Pipeline", parameter_type: null } },
    inputs: { job_type: "path:jobType", execution: "body:executionData", parameters: "body:parameters" },
    execution: { parameters: "parameters", type: "type", value: "value" },
  });
  assert.deepEqual(read(file(367)).job, { role: "list", start: "startTimeUtc", unqualified_start_suffix: "Z" });
  assert.deepEqual(read(file(368)).job, { role: "detail", id: "id", failure_message: "failureReason.message" });
});

test("each job role survives contract regeneration from the owning source annotation", () => {
  const spec = read(specPath);
  for (const id of ids) {
    const contract = read(file(id));
    const { operation, method } = find(spec, id);
    const generated = generateContract({ definitions: spec.definitions, operation, method, plane: "Fabric", id: String(id), executionIdentity: contract.execution_identity, rules });
    assert.deepEqual(generated.job, contract.job);
    assert.deepEqual(operation["x-spotultra-job"], contract.job);
  }
});

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "job-execution-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const copy = name => {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    copyFileSync(join(repositoryRoot, name), join(root, name));
  };
  for (const name of [corpus.cliBindings, corpus.index, specPath, ...ids.map(file), source, "enum/46/enum.json"]) copy(name);
  assert.equal(checkJobExecution(root).states, 6);
  return (name, change, mirrorId) => {
    if (name === corpus.cliBindings) {
      const yaml = readFileSync(join(repositoryRoot, name), "utf8");
      writeFileSync(join(root, name), change(yaml));
    } else {
      const data = read(name);
      change(data);
      writeFileSync(join(root, name), JSON.stringify(data));
      if (mirrorId) {
        const spec = read(specPath);
        find(spec, mirrorId).operation["x-spotultra-job"] = data.job;
        writeFileSync(join(root, specPath), JSON.stringify(spec));
      }
    }
    assert.throws(() => checkJobExecution(root), /job/iu, String(change));
    copy(name);
    if (mirrorId) copy(specPath);
  };
}

test("invalid job declarations are rejected even when source and contract agree", t => {
  const reject = fixture(t);
  for (const [id, change] of [
    [370, p => { p.pending_values = []; }],
    [370, p => { delete p.job_types.Notebook; }],
    [370, p => { p.job_types.New = p.job_types.DataPipeline; }],
    [370, p => { p.job_types.Notebook.job_type = "runNotebook"; }],
    [370, p => { p.job_types.Notebook.job_type = "Pipeline"; }],
    [370, p => { p.job_types.Notebook.parameter_type = 1; }],
    [370, p => { p.execution.type = p.execution.value; }],
    [370, p => { p.execution.parameters = "__proto__"; }],
    [368, p => { p.id = "missing"; }],
    [367, p => { p.start = "id"; }],
    [368, p => { p.failure_message = "failureReason.bad"; }],
    [367, p => { p.unqualified_start_suffix = "-06:00"; }],
    [368, p => { p.role = "list"; }],
    [367, p => { p.id = "id"; }],
    [368, p => { p.start = "startTimeUtc"; }],
  ]) reject(file(id), contract => change(contract.job), id);
});

test("the job contract must track the bound reads with complete and disjoint classifications", t => {
  const reject = fixture(t);
  const reads = contract => contract.response.variants[0].lifecycle.reads;
  for (const change of [
    r => { r.spotultra_id = "367"; },
    r => { r.completion.pending_values.push("Failed"); },
    r => { r.completion.succeeded_values.pop(); },
    r => { r.completion.path = "response:missing"; },
    r => { r.bindings[0].to = "path:itemId"; },
    r => { r.disposition = "accepted_untrackable"; },
  ]) reject(file(370), contract => change(reads(contract).find(read => read.disposition === "poll")));
  reject(file(370), contract => { reads(contract).push(reads(contract)[0]); });
  reject(file(370), contract => { reads(contract)[0].spotultra_id = "368"; });
  reject(file(367), contract => { contract.response.variants[0].members.find(m => m.name === "value").items.members.find(m => m.name === "status").enum_ref++; });
  reject(file(368), contract => { contract.response.variants[0].members.find(m => m.name === "startTimeUtc").type = "integer"; });
  reject(file(367), contract => { contract.response.variants[0].members.find(m => m.name === "value").items.members = []; });
});

test("drift in sources, job type choices or exchange slots blocks publication", t => {
  const reject = fixture(t);
  for (const id of ids) reject(file(id), contract => { delete contract.job; });
  reject(source, data => { data.members.find(m => m.member === "path_parameters:jobType").source.values = ["Pipeline"]; });
  reject(corpus.cliBindings, yaml => yaml.replace("execution: body:executionData", "execution: body:parameters"));
  reject(corpus.cliBindings, yaml => yaml.replace("job: path:jobInstanceId", "job: path:other"));
  reject(corpus.cliBindings, yaml => yaml.replace("job_type: path:jobType", "job_type: query:jobType"));
  reject(corpus.index, data => { data.ids.fabric["368"].retired = {}; });
});
