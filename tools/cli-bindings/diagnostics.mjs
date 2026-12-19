import { readFileSync } from "node:fs";
import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";

const { corpus } = loadConfig();
const keys = ["code_paths", "message_paths", "code_headers", "id_headers", "detail_codes", "analysis_services"];
const members = ["details_member", "code_member", "detail_member", "value_member", "analysis_services_code"];
const reserved = new Set(["constructor", "__proto__", "prototype"]);
const exact = (value, names) => value && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === names.length && names.every(name => Object.hasOwn(value, name));
const word = value => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !reserved.has(value);
const member = value => typeof value === "string" && value.split(".").every(word);
const unique = (values, valid) => Array.isArray(values) && values.length && values.every(valid) &&
  new Set(values.map(value => JSON.stringify(value))).size === values.length;

export function checkDiagnostics(root = repositoryRoot) {
  const text = readFileSync(path.join(root, corpus.serviceErrors), "utf8");
  const doc = JSON.parse(text);
  if (text !== JSON.stringify(doc, null, 2) + "\n" || !exact(doc, keys) ||
      !unique(doc.code_paths, member) || !unique(doc.message_paths, member) ||
      !unique(doc.code_headers, name => name === "x-ms-error-code") ||
      !unique(doc.id_headers, name => typeof name === "string" && /^(?:x-ms-(?:client-)?request-id|x-ms-activity-id|(?:request|activity)id)$/u.test(name)) ||
      !unique(doc.detail_codes, detail => exact(detail, ["list", "code"]) && member(detail.list) && word(detail.code)) ||
      !exact(doc.analysis_services, members) || !Object.values(doc.analysis_services).every(word)) {
    throw new Error("Invalid Microsoft service error mappings");
  }
  return { errorCodePaths: doc.code_paths.length, requestIdHeaders: doc.id_headers.length };
}
