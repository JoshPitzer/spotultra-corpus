import path from "node:path";
import { fail } from "./files.mjs";
import { CONFIG, DEFAULT_CORPUS, DEFAULT_RULINGS, DEFAULT_SOURCES } from "./settings.mjs";

const { flags, modes } = CONFIG.cli;
const flagKeys = new Map(Object.entries(flags).map(([key, flag]) => [flag, key]));

export function parseArguments(argv) {
  const result = { mode: undefined, corpus: DEFAULT_CORPUS, rulings: DEFAULT_RULINGS, sources: DEFAULT_SOURCES, out: undefined };
  const seen = new Set();
  for (let index = 0; index < argv.length; index += 2) {
    const flag = argv[index];
    const value = argv[index + 1];
    const key = flagKeys.get(flag);
    if (key === undefined) fail("argument_unknown", flag);
    if (value === undefined) fail("argument_missing_value", flag);
    if (seen.has(flag)) fail("argument_repeated", flag);
    seen.add(flag);
    result[key] = key === "mode" ? value : path.resolve(value);
  }
  if (!Object.values(modes).includes(result.mode)) fail("mode_invalid", result.mode);
  if (result.mode === modes.dump && !result.out) fail("dump_requires_out");
  if (result.mode !== modes.dump && result.out !== undefined) fail("argument_not_for_mode", { flag: flags.out, mode: result.mode });
  return result;
}
