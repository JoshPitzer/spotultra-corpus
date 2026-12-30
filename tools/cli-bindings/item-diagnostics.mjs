import path from "node:path";
import { say } from "./config.mjs";
import { readOperations } from "./operations.mjs";
import { isDeepStrictEqual } from "node:util";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { operationAnnotation } from "../update-operations/lib/contract/annotations.mjs";
import { readJson, readText, serializeJson } from "../update-operations/lib/files.mjs";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";
import { exact } from "../shared/exact-shape.mjs";

const { corpus, contract: rules, authoring } = loadConfig();
const annotation = operationAnnotation(rules, "diagnostics");

export function checkItemDiagnostics(root = repositoryRoot) {
  if (!annotation) throw new Error(say("diagnosticsAnnotationMissing", {}));
  const { ids } = readJson(path.join(root, corpus.index));
  const sources = new Map();
  const fileRead = readOperations(root).read_file.workspace.id;
  let itemDiagnostics = 0;
  let pathDiagnostics = 0;
  for (const { directory, name } of corpus.planes) {
    for (const [id, entry] of Object.entries(ids[directory] ?? {})) {
      if (entry.retired) continue;
      const key = directory + "/" + id;
      const text = readText(path.join(root, key, corpus.contract));
      const contract = JSON.parse(text);
      if (!sources.has(entry.path)) sources.set(entry.path, readJson(path.join(root, entry.path)));
      const found = findOperation(sources.get(entry.path), name, id, authoring.operationKeys);
      const source = found?.operation[annotation];
      const doc = contract.diagnostics;
      if (source === undefined && doc === undefined && key !== fileRead) continue;
      if (!found || found.operation.operationId !== contract.operation || found.method.toUpperCase() !== "GET" ||
          contract.method !== "GET" || contract.spotultra_id !== id || contract.plane !== name ||
          contract.path !== found.operation[authoring.operationKeys.fullPath] ||
          !isDeepStrictEqual(source, doc) || serializeJson(contract) !== text) throw new Error(say("diagnosticSourceMismatch", { key }));
      const kind = key === fileRead ? "path_not_found" : "item_not_found";
      const rule = doc?.[kind];
      const codes = rule?.error_codes;
      if (!exact(doc, [kind]) || !exact(rule, ["status", "error_codes"]) || rule.status !== 404 ||
          !Array.isArray(codes) || !codes.length || new Set(codes).size !== codes.length ||
          !codes.every(c => typeof c === "string" && /^[A-Za-z][A-Za-z0-9_]*$/u.test(c))) throw new Error(say("diagnosticInvalid", { key }));
      if (key === fileRead) pathDiagnostics++;
      else itemDiagnostics++;
    }
  }
  return { itemDiagnostics, pathDiagnostics };
}
