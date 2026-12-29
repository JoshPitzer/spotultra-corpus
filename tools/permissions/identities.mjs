import path from "node:path";
import rulings from "../rulings/permission-rulings.json" with { type: "json" };
import { loadConfig, planeOf } from "../update-operations/lib/config.mjs";
import { readJson, readText, serializeJson } from "../update-operations/lib/files.mjs";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";
import { createSink } from "../update-operations/lib/write/sink.mjs";
import { fill } from "../shared/template.mjs";
import settings from "./config.json" with { type: "json" };
import { permissionFor } from "./derive.mjs";

export function syncPermissions(root, mode, rules = rulings) {
  const config = loadConfig();
  const { corpus, authoring } = config;
  const index = readJson(path.join(root, corpus.index));
  const sink = createSink(root);
  const specs = new Map();
  const unused = new Set(Object.keys(rules));
  const summary = { operations: 0 };
  for (const [plane, entries] of Object.entries(index.ids)) {
    const provider = planeOf(config, plane);
    for (const [id, entry] of Object.entries(entries)) {
      if (entry.retired) continue;
      const key = plane + "/" + id;
      const contract = readJson(path.join(root, key, corpus.contract));
      const file = path.join(root, key, corpus.identity);
      const text = readText(file);
      const identity = JSON.parse(text);
      if (identity.document !== config.identity.header.document || identity.plane !== provider.name || identity.spotultra_id !== id ||
          ["plane", "spotultra_id", "operation", "execution_identity"].some(field => identity[field] !== contract[field])) {
        throw new Error(key + " execution identity mismatch");
      }
      if (!specs.has(entry.path)) specs.set(entry.path, readJson(path.join(root, entry.path)));
      const found = findOperation(specs.get(entry.path), contract.plane, id, authoring.operationKeys);
      if (!found || found.operation.operationId !== contract.operation || found.method.toUpperCase() !== contract.method) throw new Error(key + " source operation mismatch");
      const permission = permissionFor(key, found.operation, contract, rules);
      unused.delete(key);
      identity.delegated_scopes = permission;
      if (mode === "build") sink.json(file, identity);
      else if (serializeJson(identity) !== text) throw new Error(fill(settings.messages.staleScopes, { key }));
      summary.operations++;
      summary[permission.kind] = (summary[permission.kind] ?? 0) + 1;
    }
  }
  for (const key of unused) throw new Error("Unused permission ruling " + key);
  if (mode === "build") sink.flush();
  return summary;
}
