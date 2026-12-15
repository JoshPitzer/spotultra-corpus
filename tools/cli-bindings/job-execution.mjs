import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

const { corpus } = loadConfig();
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const word = value => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
const field = (members, name) => members?.find(member => member.name === name);
const same = (read, operation) => read.plane === operation.plane && read.spotultra_id === operation.spotultra_id;

function checkTypes(doc, source, run, slots) {
  const member = slots.job_type.replace(/^path:/u, "path_parameters:");
  const allowed = source.members.find(input => input.member === member)?.source?.values;
  if (!Array.isArray(allowed) || !run.body.members.some(input => "body:" + input.name === slots.execution && input.type === "object")) throw new Error("Missing job type choices or execution slot");
  if (!exact(doc.job_types, ["Notebook", "DataPipeline"])) throw new Error("Invalid Fabric job item types");
  const seen = new Set();
  for (const spec of Object.values(doc.job_types)) {
    if (!exact(spec, ["job_type", "parameter_type"]) || !word(spec.job_type) || !allowed.includes(spec.job_type) ||
        seen.has(spec.job_type) || !(spec.parameter_type === null || word(spec.parameter_type))) throw new Error("Invalid job type or parameter encoding");
    seen.add(spec.job_type);
  }
  if (!exact(doc.execution, ["parameters", "type", "value"]) || !Object.values(doc.execution).every(word) ||
      doc.execution.type === doc.execution.value) throw new Error("Invalid job parameter fields");
}

function checkInstances(instance, run, list, detail, root) {
  if (!exact(instance, ["id", "start", "failure_message", "unqualified_start_suffix"]) ||
      !word(instance.id) || !word(instance.start) || typeof instance.failure_message !== "string" ||
      !instance.failure_message.split(".").every(word) || !["Z", "+00:00"].includes(instance.unqualified_start_suffix)) throw new Error("Invalid job instance fields");
  const reads = run.response.variants.flatMap(({ lifecycle }) => lifecycle.kind === "accepted_with_reconciliation_read" ? lifecycle.reads ?? [] : []);
  const polls = reads.filter(read => read.disposition === "poll");
  if (polls.length !== 1 || !same(polls[0], detail) || !reads.some(read => same(read, list) && read.disposition === "accepted_untrackable")) throw new Error("Mismatched job tracking reads");
  const completion = polls[0].completion;
  const status = /^response:([A-Za-z_]\w*)$/u.exec(completion?.path)?.[1];
  const history = list.response.variants[0];
  const rows = field(history.members, history.pagination?.collection_path)?.items?.members;
  const fields = detail.response.variants[0].members;
  const names = [instance.id, instance.start, instance.failure_message, status];
  if (!status || new Set(names).size !== names.length || list.response.variants.length !== 1 || detail.response.variants.length !== 1 ||
      ![rows, fields].every(items => names.every(name => field(items, name)?.type === "string") && field(items, instance.id).format === "uuid")) throw new Error("Job fields disagree with the history or detail contract");
  const ref = field(fields, status).enum_ref;
  if (!Number.isInteger(ref) || field(rows, status).enum_ref !== ref) throw new Error("Job status enum mismatch");
  const states = readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values;
  const groups = [completion.pending_values, completion.succeeded_values, completion.failed_values];
  const values = groups.flat();
  if (!groups.every(group => Array.isArray(group) && group.length && group.every(word)) ||
      new Set(values).size !== values.length || states.length !== values.length || !states.every(state => values.includes(state))) throw new Error("Incomplete or overlapping job states");
  return states.length;
}

export function checkJobExecution(root = repositoryRoot, doc = readJson(path.join(root, corpus.jobExecution))) {
  if (!exact(doc, ["document", "job_types", "execution", "instance"]) || doc.document !== "fabric-job-execution") throw new Error("Invalid job execution document");
  const { operations } = readJson(path.join(root, corpus.cliBindings));
  const { id, slots } = operations.run_job.workspace;
  const contract = binding => readJson(path.join(root, binding.workspace.id, corpus.contract));
  const run = contract(operations.run_job);
  checkTypes(doc, readJson(path.join(root, id, corpus.valueSource)), run, slots);
  const states = checkInstances(doc.instance, run, contract(operations.job_instances), contract(operations.job_instance), root);
  return { jobTypes: Object.keys(doc.job_types).length, states };
}
