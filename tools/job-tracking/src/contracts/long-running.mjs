import { isDeepStrictEqual } from "node:util";
import { acceptedStatus, enumValues, successVariants, vocabulary } from "../contract.mjs";

const fields = new Map([
  ["status", ["kind", "role", "operation_id_header", "state_path", "pending_values", "succeeded_values", "failed_values"]],
  ["result", ["kind", "role", "transient_result_statuses", "result_status_aliases"]],
]);
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const exact = (value, keys) => record(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const statusCode = value => Number.isInteger(value) && value >= 200 && value <= 599;

function readTarget(contract) {
  const members = contract?.path_parameters?.members;
  const parameter = members?.[0];
  if (contract?.method !== "GET" || contract.body || members?.length !== 1 || !parameter.required || parameter.type !== "string" || parameter.format !== "uuid" ||
      !contract.path.split("/").includes("{" + parameter.name + "}") || (contract.path.match(/\{[^{}]+\}/gu) ?? []).length !== 1 ||
      [contract.query_parameters, contract.header_parameters].some(section => section !== undefined)) return undefined;
  return contract;
}

function trackingReads(corpus, kind, problems) {
  const reads = new Map();
  const annotation = corpus.config.contract.operationAnnotations.find(([, field]) => field === "lifecycle_tracking")?.[0];
  if (!annotation) {
    problems.push("Missing lifecycle_tracking annotation mapping");
    return reads;
  }
  for (const { key, found, contract } of corpus.operations.values()) {
    const policy = contract.lifecycle_tracking;
    const source = found?.operation[annotation];
    if (!isDeepStrictEqual(source, policy)) problems.push(key + " lifecycle_tracking differs from " + annotation);
    if (policy === undefined) continue;
    if (policy?.kind !== kind || !fields.has(policy.role) || !exact(policy, fields.get(policy.role))) {
      problems.push(key + " invalid lifecycle policy shape");
      continue;
    }
    if (reads.has(policy.role)) problems.push(key + " duplicate " + kind + " " + policy.role + " read");
    else reads.set(policy.role, contract);
  }
  for (const role of fields.keys()) if (!reads.has(role)) problems.push("Missing " + kind + " " + role + " read");
  return reads;
}

export function longRunningPolicies(corpus) {
  const kind = vocabulary(corpus).longRunning;
  const problems = [];
  const reads = trackingReads(corpus, kind, problems);
  if (problems.length) return problems;
  const problem = message => kind + " " + message;
  const state = readTarget(reads.get("status"));
  const result = readTarget(reads.get("result"));
  if (!state || !result || state.host !== result.host || state.plane !== result.plane || state.path === result.path ||
      state.path_parameters.members[0].name !== result.path_parameters.members[0].name) return [problem("invalid status or result read")];
  const tracking = state.lifecycle_tracking;
  const groups = [tracking.pending_values, tracking.succeeded_values, tracking.failed_values];
  if (!groups.every(group => Array.isArray(group) && group.length && group.every(value => typeof value === "string" && value.trim()))) return [problem("invalid state groups")];
  const states = groups.flat();
  if (new Set(states).size !== states.length) problems.push(problem("overlapping or repeated states"));
  for (const variant of successVariants(state)) {
    const member = variant.members?.find(m => m.name === tracking.state_path);
    const values = member?.enum_ref ? enumValues(corpus, member.enum_ref) : [];
    if (member?.type !== "string" || !member.always_present || variant.lifecycle.kind !== vocabulary(corpus).terminal ||
        values.length !== states.length || !values.every(v => states.includes(v))) problems.push(problem("states must match the status member and its enum"));
  }
  if (!successVariants(state).length || !successVariants(result).length || successVariants(result).some(v => v.lifecycle.kind !== vocabulary(corpus).terminal)) problems.push(problem("tracking reads must return terminal responses"));
  const codes = result.lifecycle_tracking.transient_result_statuses;
  const results = successVariants(result).map(v => v.status);
  const schemas = new Set();
  let headerDeclared = false;
  for (const { key, contract } of corpus.operations.values()) {
    for (const variant of successVariants(contract)) {
      if (variant.lifecycle.kind !== kind) continue;
      if (variant.status !== acceptedStatus(corpus) || contract.plane !== state.plane || contract.host !== state.host) problems.push(problem(key + " cannot use these lifecycle reads"));
      if (variant.headers?.members.some(m => m.name === tracking.operation_id_header)) headerDeclared = true;
      const schema = variant.lifecycle.result_status;
      if (schema === undefined) continue;
      schemas.add(schema);
      if (!successVariants(contract).some(v => v.status === schema && v.lifecycle.kind === vocabulary(corpus).terminal)) problems.push(problem(key + " has no terminal result variant"));
    }
  }
  if (!headerDeclared || typeof tracking.operation_id_header !== "string" || !/^[A-Za-z0-9-]+$/u.test(tracking.operation_id_header)) problems.push(problem("operation ID header is absent from all producers"));
  if (!Array.isArray(codes) || new Set(codes).size !== codes.length || codes.some(code => !statusCode(code) || results.includes(code) || schemas.has(code))) problems.push(problem("invalid transient result statuses"));
  const aliases = result.lifecycle_tracking.result_status_aliases;
  if (!record(aliases) || Object.entries(aliases).some(([from, to]) => !results.some(n => String(n) === from) || !schemas.has(to) || String(to) === from) ||
      [...schemas].some(code => !results.includes(code) && !Object.values(aliases).includes(code))) problems.push(problem("result status aliases do not connect the result read to the declared schemas"));
  return problems;
}
