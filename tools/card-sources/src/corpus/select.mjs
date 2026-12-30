import { fill } from "../../../shared/template.mjs";
import { loadConfig } from "../config.mjs";
export function selectOperations(operations, selection, config = loadConfig()) {
  if (!selection) throw new Error(fill(config.messages.selection_required, { operations: config.optionNames.operations, all: config.cli.all }));
  if (selection === config.cli.all) return operations;
  const wanted = selection.split(",").map((item) => item.trim()).filter(Boolean);
  const known = new Map(operations.map((operation) => [`${operation.plane}/${operation.id}`, operation]));
  const unknown = wanted.filter((item) => !known.has(item));
  if (unknown.length) throw new Error(fill(config.messages.unknown, { items: unknown.join(", ") }));
  return wanted.map((item) => known.get(item));
}
