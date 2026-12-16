import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readOperations } from "./operations.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const annotation = rules.operationAnnotations.find(([, field]) => field === "refresh")?.[0];
const provider = corpus.planes.find(p => p.name === "PowerBI");
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const word = value => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
const words = value => Array.isArray(value) && value.length > 0 && value.every(word) && new Set(value).size === value.length;
const clientError = value => Number.isInteger(value) && value >= 400 && value < 500;
const field = (members, name) => members?.find(m => m.name === name);

function contractReader(root) {
  const index = readJson(path.join(root, corpus.index)).ids[provider.directory];
  const specs = new Map();
  return (id, method) => {
    const number = id?.split("/")[1];
    const entry = index[number];
    if (!entry || entry.retired || id !== provider.directory + "/" + number || !/^[1-9][0-9]*$/u.test(number)) throw new Error("Invalid refresh operation " + id);
    const contract = readJson(path.join(root, id, corpus.contract));
    if (!specs.has(entry.path)) specs.set(entry.path, readJson(path.join(root, entry.path)));
    const keys = authoring.operationKeys;
    const found = findOperation(specs.get(entry.path), provider.name, number, keys);
    if (!found || contract.plane !== provider.name || contract.spotultra_id !== number || contract.method !== method ||
        found.method.toUpperCase() !== method || found.operation.operationId !== contract.operation ||
        found.operation[keys.fullPath] !== contract.path || found.operation[keys.host] !== contract.host ||
        !annotation || !isDeepStrictEqual(found.operation[annotation], contract.refresh)) throw new Error(id + " refresh source mismatch");
    return contract;
  };
}

function pair(read, bindings, role, method) {
  const workspace = read(bindings?.workspace?.id, method);
  const personal = read(bindings?.personal?.id, method);
  const reference = { role, from: { plane: workspace.plane, spotultra_id: workspace.spotultra_id } };
  if (workspace.refresh?.role !== role || !isDeepStrictEqual(personal.refresh, reference) || workspace.host !== personal.host ||
      !bindings.workspace.slots.workspace || bindings.personal.slots.workspace) throw new Error("Invalid refresh " + role + " reference");
  return { workspace, personal };
}

function validate(model, start, history) {
  if (!exact(model, ["role", "member", "value"]) || !word(model.member) || typeof model.value !== "boolean" ||
      !exact(start, ["role", "request", "not_refreshable", "daily_refresh_limit_status"]) ||
      !exact(history, ["role", "history", "history_completion", "correlation", "error_code_members"])) throw new Error("Invalid refresh owner");
  const { request, not_refreshable: refused, daily_refresh_limit_status: limit } = start;
  const { history: h, history_completion: states, correlation: match, error_code_members: codes } = history;
  if (!exact(request, ["notify", "full"]) || !word(request.notify) || !exact(request.full, ["type", "apply_policy", "table"]) ||
      !word(request.full.type) || !word(request.full.table) || typeof request.full.apply_policy !== "boolean") throw new Error("Invalid refresh request");
  if (!exact(h, ["collection", "id", "refresh_type", "request_id", "exception", "top", "latest_top"]) || !word(h.collection) ||
      !Number.isSafeInteger(h.top) || h.top <= 1 || h.latest_top !== 1) throw new Error("Invalid refresh history");
  if (!exact(states, ["state_path", "pending_values", "additional_failed_values"]) || !words(states.pending_values) || !words(states.additional_failed_values) ||
      !words([h.id, h.refresh_type, h.request_id, h.exception, states.state_path])) throw new Error("Invalid refresh fields or states");
  if (!exact(match, ["case_sensitive", "without_request_id", "plain_types", "full_types"]) || typeof match.case_sensitive !== "boolean" ||
      !["none", "unique_newer_id"].includes(match.without_request_id) || !words(match.plain_types) || !words(match.full_types) ||
      !words([...match.plain_types, ...match.full_types])) throw new Error("Invalid refresh correlation");
  if (!exact(refused, ["status", "refused_status"]) ||
      !word(refused.status) || !clientError(refused.refused_status) || !clientError(limit) || limit === refused.refused_status ||
      !Array.isArray(codes) || !codes.length || !codes.every(words)) throw new Error("Invalid refresh refusal or error code mapping");
}

function checkDetails(read, run, states, values) {
  const response = run.response.variants.find(v => v.status === 202);
  const tracking = response?.lifecycle.read;
  const headers = tracking?.bindings?.filter(b => b.from.startsWith("response_header:"));
  if (tracking?.recover_uncertain_write !== true || !tracking.completion || tracking.plane !== run.plane || headers?.length !== 1 ||
      !field(response.headers?.members, headers[0].from.slice("response_header:".length)) || !headers[0].to.startsWith("path:")) {
    throw new Error("Invalid refresh correlation header");
  }
  const details = read(provider.directory + "/" + tracking.spotultra_id, "GET");
  const again = details.response.variants.find(v => v.status === 202)?.lifecycle.read;
  const names = run.path_parameters.members.map(m => "path:" + m.name);
  const params = [...names, headers[0].to];
  const bound = (bindings, source) => bindings?.some(b => b.from === source && b.to === source);
  if (details.host !== run.host || details.path !== run.path + "/{" + headers[0].to.slice(5) + "}" ||
      details.refresh !== undefined || details.path_parameters?.members?.length !== params.length || again?.plane !== details.plane || again.spotultra_id !== details.spotultra_id ||
      tracking.spotultra_id !== details.spotultra_id || !isDeepStrictEqual(tracking.completion, again.completion) || tracking.bindings.length !== params.length ||
      again.bindings?.length !== params.length || !names.every(name => bound(tracking.bindings, name)) ||
      !params.every(name => bound(again.bindings, name) && field(details.path_parameters.members, name.slice(5))?.required)) {
    throw new Error("Invalid refresh execution details or scope");
  }
  const { succeeded_values: success, failed_values: failed, path: status } = tracking.completion;
  const all = [success, failed, states.pending_values, states.additional_failed_values].flat();
  if (!words(success) || !words(failed) || !words(all)) throw new Error("Overlapping refresh states");
  for (const variant of details.response.variants) {
    const member = variant.members?.find(m => "response:" + m.name === status);
    const allowed = values(member?.enum_ref);
    if (member?.type !== "string" || !all.every(state => allowed.includes(state))) throw new Error("Invalid refresh detail states");
  }
}

function checkList(root, id, contract, h, states) {
  const source = readJson(path.join(root, id, corpus.valueSource));
  const records = "response:" + h.collection + "[]";
  const lists = source.lists?.filter(list => list.records === records);
  if (source.plane !== contract.plane || source.spotultra_id !== contract.spotultra_id || lists?.length !== 1 ||
      ![h.id, h.refresh_type, states.state_path].every(name => lists[0].show?.includes(records + "." + name))) {
    throw new Error(id + " refresh history list mismatch");
  }
}

export function checkRefreshExecution(root = repositoryRoot) {
  const operations = readOperations(root);
  const read = contractReader(root);
  const models = pair(read, operations.read_model, "model", "GET");
  const starts = pair(read, operations.start_refresh, "start", "POST");
  const histories = pair(read, operations.refresh_history, "history", "GET");
  validate(models.workspace.refresh, starts.workspace.refresh, histories.workspace.refresh);
  const { request } = starts.workspace.refresh;
  const { history: h, history_completion: states, correlation: match } = histories.workspace.refresh;
  const values = ref => Number.isInteger(ref) ? readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values : [];
  const checks = [];
  for (const scope of ["workspace", "personal"]) {
    const binding = operations.start_refresh[scope];
    const run = starts[scope], history = histories[scope], model = models[scope];
    const requestField = slot => run.body.members.find(m => "body:" + m.name === binding.slots[slot]);
    if (run.path !== history.path || !run.path.startsWith(model.path + "/") || run.host !== history.host || run.host !== model.host ||
        run.path_parameters.members.length !== (scope === "workspace" ? 2 : 1) ||
        !values(requestField("notify")?.enum_ref).includes(request.notify) || !values(requestField("type")?.enum_ref).includes(request.full.type) ||
        requestField("apply_policy")?.type !== "boolean" || field(requestField("objects")?.items?.members, request.full.table)?.type !== "string" ||
        !history.query_parameters.members.some(m => "query:" + m.name === operations.refresh_history[scope].slots.top && m.type === "integer")) throw new Error(scope + " refresh request mismatch");
    checkDetails(read, run, states, values);
    checkList(root, operations.refresh_history[scope].id, history, h, states);
    const collection = field(history.response.variants[0].members, h.collection);
    const rows = collection?.items?.members;
    if (collection?.type !== "array" || field(rows, h.id)?.type !== "integer" ||
        ![h.request_id, h.refresh_type, h.exception, states.state_path].every(name => field(rows, name)?.type === "string") ||
        field(model.response.variants[0].members, models.workspace.refresh.member)?.type !== "boolean") throw new Error(scope + " refresh response mismatch");
    const allowed = values(field(rows, h.refresh_type).enum_ref);
    if (![...match.plain_types, ...match.full_types].every(value => allowed.includes(value))) throw new Error(scope + " unknown refresh type");
    checks.push(binding.id);
  }
  return { refreshOperations: checks };
}
