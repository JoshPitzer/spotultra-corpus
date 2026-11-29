import { fieldOf } from "./json-values.mjs";
import { planeByName } from "./layout.mjs";

const listOf = (value) => (Array.isArray(value) ? value : []);

export const routingEntries = (corpus) =>
  fieldOf(corpus.json(corpus.config.root.routing), corpus.config.root.routing_keys.entries);

export function releaseFlags(corpus) {
  const keys = corpus.config.root.routing_keys;
  const flags = new Map();
  for (const entry of listOf(routingEntries(corpus))) {
    const plane = planeByName(corpus.config, fieldOf(entry, keys.plane));
    const flag = fieldOf(entry, keys.flag);
    if (plane === undefined || typeof flag !== "string") continue;
    for (const option of listOf(fieldOf(entry, keys.flag_options))) {
      flags.set(`${plane.directory}/${fieldOf(option, keys.id)}`, { flag, value: fieldOf(option, keys.flag_value) });
    }
  }
  return flags;
}
