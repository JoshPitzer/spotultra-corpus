import path from "node:path";

function registerRow(id, entry, status) {
  const { definition, mapping } = entry;
  const operations = new Set(mapping.usage.map((usage) => usage.plane_id)).size;
  return `| ${id} | ${definition.name} | ${definition.type} | ${definition.closed} | ${definition.values.length} | ${operations} | ${mapping.usage.length} | ${mapping.usage.length ? status.used : status.unused} |`;
}

function surroundings(existing, heading) {
  const lines = existing.split("\n");
  const start = lines.findIndex((line) => line.startsWith("|"));
  if (start < 0) return { head: existing.trim() ? `${existing.replace(/\n+$/, "")}\n\n` : `${heading}\n\n`, tail: "" };
  let end = start;
  while (end < lines.length && lines[end].startsWith("|")) end += 1;
  return { head: lines.slice(0, start).map((line) => `${line}\n`).join(""), tail: lines.slice(end).join("\n") };
}

export function saveEnums(store, written) {
  for (const [id, entry] of store.enums) {
    if (!entry.changed) continue;
    written.json(path.join(store.directory, String(id), store.files.definition), entry.definition);
    written.json(path.join(store.directory, String(id), store.files.mapping), entry.mapping);
  }
  const { columns, status, heading } = store.config.register;
  const rows = [...store.enums.keys()].sort((left, right) => left - right).map((id) => registerRow(id, store.enums.get(id), status));
  const table = [`| ${columns.join(" | ")} |`, `| ${columns.map(() => "---").join(" | ")} |`, ...rows].join("\n");
  const { head, tail } = surroundings(written.read(store.register) ?? "", heading);
  written.text(store.register, `${head}${table}\n${tail}`);
}
