import path from "node:path";
import { readOperations } from "./operations.mjs";
import { isDeepStrictEqual } from "node:util";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson, readText, serializeJson } from "../update-operations/lib/files.mjs";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";

const { corpus, contract: rules, authoring } = loadConfig();
const annotation = rules.operationAnnotations.find(([, field]) => field === "diagnostics")?.[0];
const exact = (object, keys) => object && typeof object === "object" && !Array.isArray(object) &&
  Object.keys(object).length === keys.length && keys.every(key => Object.hasOwn(object, key));

export function checkItemDiagnostics(root = repositoryRoot) {
  if (!annotation) throw new Error("Missing diagnostics annotation mapping");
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
          !isDeepStrictEqual(source, doc) || serializeJson(contract) !== text) throw new Error(key + " item diagnostic source mismatch");
      const kind = key === fileRead ? "path_not_found" : "item_not_found";
      const rule = doc?.[kind];
      const codes = rule?.error_codes;
      if (!exact(doc, [kind]) || !exact(rule, ["status", "error_codes"]) || rule.status !== 404 ||
          !Array.isArray(codes) || !codes.length || new Set(codes).size !== codes.length ||
          !codes.every(c => typeof c === "string" && /^[A-Za-z][A-Za-z0-9_]*$/u.test(c))) throw new Error(key + " invalid item diagnostic");
      if (key === fileRead) pathDiagnostics++;
      else itemDiagnostics++;
    }
  }
  return { itemDiagnostics, pathDiagnostics };
}
