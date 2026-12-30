import { readFileSync } from "node:fs";
import path from "node:path";

export function readOperations(root, config) {
  const index = JSON.parse(readFileSync(path.join(root, config.index_file), "utf8"));
  return config.planes.flatMap((plane) =>
    Object.entries(index.ids?.[plane.directory] ?? {})
      .map(([id, entry]) => ({ plane: plane.directory, name: plane.name, id, spec: entry.path }))
      .sort((a, b) => Number(a.id) - Number(b.id)),
  );
}
