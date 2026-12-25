import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readOperations } from "./operations.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const annotation = rules.operationAnnotations.find(([, key]) => key === "job")?.[0];
const provider = corpus.planes.find(p => p.name === "Fabric");
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const word = value => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
const field = (members, name) => members?.find(member => member.name === name);
const same = (read, operation) => read.plane === operation.plane && read.spotultra_id === operation.spotultra_id;

function jobReader(root) {
  const index = readJson(path.join(root, corpus.index)).ids[provider.directory];
  const specs = new Map();
  return (binding, role, fields, inputs) => {
    const { id, slots } = binding?.workspace ?? {};
    const number = id?.split("/")[1];
    const entry = index[number];
    if (!entry || entry.retired || id !== provider.directory + "/" + number || binding.personal || !exact(slots, inputs)) {
      throw new Error("Invalid job " + role + " binding");
    }
    const contract = readJson(path.join(root, id, corpus.contract));
    if (!specs.has(entry.path)) specs.set(entry.path, readJson(path.join(root, entry.path)));
    const keys = authoring.operationKeys;
    const found = findOperation(specs.get(entry.path), provider.name, number, keys);
    if (!found || contract.plane !== provider.name || contract.spotultra_id !== number || contract.method !== (role === "run" ? "POST" : "GET") ||
        found.method.toUpperCase() !== contract.method || found.operation.operationId !== contract.operation ||
        found.operation[keys.fullPath] !== contract.path || found.operation[keys.host] !== contract.host ||
        !annotation || !isDeepStrictEqual(found.operation[annotation], contract.job)) throw new Error(id + " job source mismatch");
    if (!exact(contract.job, ["role", ...fields]) || contract.job.role !== role) throw new Error("Invalid job " + role + " declaration");
    for (const input of inputs) {
      if (input === "execution") continue;
      const member = contract.path_parameters?.members.find(m => "path:" + m.name === slots[input]);
      if (!member?.required || member.type !== "string" || (input !== "job_type" && member.format !== "uuid")) {
        throw new Error("Invalid job " + role + " path slot " + input);
      }
    }
    return contract;
  };
}

function checkTypes(source, run, slots) {
  const doc = run.job;
  const member = slots.job_type.replace(/^path:/u, "path_parameters:");
  const choice = source.members?.find(input => input.member === member);
  const allowed = choice?.source?.values;
  if (!same(source, run) || choice?.kind !== "fixed_values" || !Array.isArray(allowed) ||
      !run.body?.members.some(input => "body:" + input.name === slots.execution && input.type === "object")) throw new Error("Missing job type choices or execution slot");
  if (!exact(doc.job_types, ["Notebook", "DataPipeline"])) throw new Error("Invalid Fabric job item types");
  const seen = new Set();
  for (const spec of Object.values(doc.job_types)) {
    if (!exact(spec, ["job_type", "parameter_type"]) || !word(spec.job_type) || !allowed.includes(spec.job_type) ||
        seen.has(spec.job_type) || !(spec.parameter_type === null || word(spec.parameter_type))) throw new Error("Invalid job type or parameter encoding");
    seen.add(spec.job_type);
  }
  if (!exact(doc.inputs, ["job_type", "execution", "parameters"]) || doc.inputs.job_type !== slots.job_type || doc.inputs.execution !== slots.execution ||
      !run.body.members.some(input => "body:" + input.name === doc.inputs.parameters && input.type === "array")) throw new Error("Invalid job inputs");
  if (!exact(doc.execution, ["parameters", "type", "value"]) || !Object.values(doc.execution).every(word) ||
      doc.execution.type === doc.execution.value) throw new Error("Invalid job parameter fields");
}

function checkReads(run, list, detail, operations) {
  const accepted = run.response.variants.find(v => v.status === rules.vocabulary.acceptedStatus);
  const reads = accepted?.lifecycle?.reads;
  const poll = reads?.find(read => read.disposition === "poll");
  const history = reads?.find(read => read.disposition === "accepted_untrackable");
  if (accepted?.lifecycle.kind !== "accepted_with_reconciliation_read" || reads?.length !== 2 ||
      !poll || !same(poll, detail) || !history || !same(history, list) || list.host !== run.host || detail.host !== run.host) {
    throw new Error("Mismatched job tracking reads");
  }
  const slots = operations.run_job.workspace.slots;
  const detailSlots = operations.job_instance.workspace.slots;
  const query = "query:" + slots.job_type.slice("path:".length);
  if (detail.path !== list.path + "/{" + detailSlots.job.slice("path:".length) + "}" ||
      !list.query_parameters?.members.some(m => "query:" + m.name === query && m.type === "string") ||
      !history.bindings?.some(b => b.from === "location:" + query && b.to === query)) throw new Error("Invalid job tracking route");
  for (const [read, bound] of [[history, operations.job_instances.workspace.slots], [poll, detailSlots]]) {
    if (read.target?.kind !== "response_location" || read.bindings?.length !== (read === poll ? 2 : 3) ||
        !["workspace", "item"].every(key => read.bindings.some(b => b.from === slots[key] && b.to === bound[key]))) {
      throw new Error("Invalid job tracking scope");
    }
  }
  return poll.completion;
}

function checkInstances(list, detail, completion, root) {
  const { id, failure_message } = detail.job;
  const { start, unqualified_start_suffix } = list.job;
  if (!word(id) || !word(start) || typeof failure_message !== "string" ||
      !failure_message.split(".").every(word) || !["Z", "+00:00"].includes(unqualified_start_suffix)) throw new Error("Invalid job instance fields");
  const status = /^response:([A-Za-z_]\w*)$/u.exec(completion?.path)?.[1];
  const history = list.response.variants[0];
  const rows = field(history.members, history.pagination?.collection_path)?.items?.members;
  const fields = detail.response.variants[0].members;
  const names = [id, start, failure_message, status];
  if (!word(status) || new Set(names).size !== names.length || list.response.variants.length !== 1 || detail.response.variants.length !== 1 ||
      ![rows, fields].every(items => names.every(name => field(items, name)?.type === "string") && field(items, id).format === "uuid")) throw new Error("Job fields disagree with the history or detail contract");
  const ref = field(fields, status).enum_ref;
  if (!Number.isInteger(ref) || field(rows, status).enum_ref !== ref) throw new Error("Job status enum mismatch");
  const states = readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values;
  const groups = [completion.pending_values, completion.succeeded_values, completion.failed_values];
  const values = groups.flat();
  if (!groups.every(group => Array.isArray(group) && group.length && group.every(word)) ||
      new Set(values).size !== values.length || states.length !== values.length || !states.every(state => values.includes(state))) throw new Error("Incomplete or overlapping job states");
  return states.length;
}

export function checkJobExecution(root = repositoryRoot) {
  const operations = readOperations(root);
  const read = jobReader(root);
  const run = read(operations.run_job, "run", ["job_types", "inputs", "execution"], ["workspace", "item", "job_type", "execution"]);
  const list = read(operations.job_instances, "list", ["start", "unqualified_start_suffix"], ["workspace", "item"]);
  const detail = read(operations.job_instance, "detail", ["id", "failure_message"], ["workspace", "item", "job"]);
  const { id, slots } = operations.run_job.workspace;
  checkTypes(readJson(path.join(root, id, corpus.valueSource)), run, slots);
  const completion = checkReads(run, list, detail, operations);
  const states = checkInstances(list, detail, completion, root);
  return { jobTypes: Object.keys(run.job.job_types).length, states };
}
