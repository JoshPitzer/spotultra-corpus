import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

const { corpus } = loadConfig();
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const word = value => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
const words = value => Array.isArray(value) && value.length > 0 && value.every(word) && new Set(value).size === value.length;
const clientError = value => Number.isInteger(value) && value >= 400 && value < 500;
const field = (members, name) => members?.find(m => m.name === name);

function validate(doc) {
  if (!exact(doc, ["document", "request", "history", "history_completion", "correlation", "not_refreshable", "daily_refresh_limit_status", "error_code_members"]) ||
      doc.document !== "power-bi-refresh-execution") throw new Error("Invalid refresh execution document");
  const { request, history: h, history_completion: states, correlation: match, not_refreshable: refused, daily_refresh_limit_status: limit, error_code_members: codes } = doc;
  if (!exact(request, ["notify", "full"]) || !word(request.notify) || !exact(request.full, ["type", "apply_policy", "table"]) ||
      !word(request.full.type) || !word(request.full.table) || typeof request.full.apply_policy !== "boolean") throw new Error("Invalid refresh request");
  if (!exact(h, ["collection", "id", "refresh_type", "request_id", "exception", "top", "latest_top"]) || !word(h.collection) ||
      !Number.isSafeInteger(h.top) || h.top <= 1 || h.latest_top !== 1) throw new Error("Invalid refresh history");
  if (!exact(states, ["state_path", "pending_values", "additional_failed_values"]) || !words(states.pending_values) || !words(states.additional_failed_values) ||
      !words([h.id, h.refresh_type, h.request_id, h.exception, states.state_path])) throw new Error("Invalid refresh fields or states");
  if (!exact(match, ["case_sensitive", "without_request_id", "plain_types", "full_types"]) || typeof match.case_sensitive !== "boolean" ||
      !["none", "unique_newer_id"].includes(match.without_request_id) || !words(match.plain_types) || !words(match.full_types) ||
      !words([...match.plain_types, ...match.full_types])) throw new Error("Invalid refresh correlation");
  if (!exact(refused, ["member", "value", "status", "refused_status"]) || !word(refused.member) || typeof refused.value !== "boolean" ||
      !word(refused.status) || !clientError(refused.refused_status) || !clientError(limit) || limit === refused.refused_status ||
      !Array.isArray(codes) || !codes.length || !codes.every(words)) throw new Error("Invalid refresh refusal or error code mapping");
}

export function checkRefreshExecution(root = repositoryRoot, doc = readJson(path.join(root, corpus.refreshExecution))) {
  validate(doc);
  const { operations } = readJson(path.join(root, corpus.cliBindings));
  const { request, history: h, history_completion: states, correlation: match } = doc;
  const values = ref => Number.isInteger(ref) ? readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values : [];
  const checks = [];
  for (const scope of ["workspace", "personal"]) {
    const binding = operations.start_refresh[scope];
    const contract = role => readJson(path.join(root, operations[role][scope].id, corpus.contract));
    const run = contract("start_refresh"), history = contract("refresh_history"), model = contract("read_model");
    const requestField = slot => run.body.members.find(m => "body:" + m.name === binding.slots[slot]);
    if (run.path !== history.path || run.plane !== history.plane || run.plane !== model.plane ||
        !values(requestField("notify")?.enum_ref).includes(request.notify) || !values(requestField("type")?.enum_ref).includes(request.full.type) ||
        requestField("apply_policy")?.type !== "boolean" || field(requestField("objects")?.items?.members, request.full.table)?.type !== "string" ||
        !history.query_parameters.members.some(m => "query:" + m.name === operations.refresh_history[scope].slots.top && m.type === "integer")) throw new Error(scope + " refresh request mismatch");
    const response = run.response.variants.find(v => v.lifecycle.read?.recover_uncertain_write);
    const read = response?.lifecycle.read;
    const headers = read?.bindings.filter(b => b.from.startsWith("response_header:"));
    if (headers?.length !== 1 || !field(response.headers.members, headers[0].from.slice("response_header:".length))) throw new Error(scope + " refresh correlation header mismatch");
    const { succeeded_values: success, failed_values: failed } = read.completion;
    if (!words(success) || !words(failed) || !words([...success, ...failed, ...states.pending_values, ...states.additional_failed_values])) throw new Error(scope + " overlapping refresh states");
    const collection = field(history.response.variants[0].members, h.collection);
    const rows = collection?.items?.members;
    if (collection?.type !== "array" || field(rows, h.id)?.type !== "integer" ||
        ![h.request_id, h.refresh_type, h.exception, states.state_path].every(name => field(rows, name)?.type === "string") ||
        field(model.response.variants[0].members, doc.not_refreshable.member)?.type !== "boolean") throw new Error(scope + " refresh response mismatch");
    const allowed = values(field(rows, h.refresh_type).enum_ref);
    if (![...match.plain_types, ...match.full_types].every(value => allowed.includes(value))) throw new Error(scope + " unknown refresh type");
    checks.push(binding.id);
  }
  return { refreshOperations: checks };
}
