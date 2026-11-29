import path from "node:path";
import { settings } from "./config.mjs";

export function parseArguments(argv) {
  const [mode, ...rest] = argv;
  const { modes, corpusOption, usage } = settings.cli;
  const at = rest.indexOf(corpusOption);
  const corpus = at === -1 ? undefined : rest[at + 1];
  const known = rest.length === (at === -1 ? 0 : 2);
  if (!Object.values(modes).includes(mode) || !known || (at !== -1 && corpus === undefined)) throw new Error(usage);
  return { mode, corpus: corpus === undefined ? undefined : path.resolve(corpus) };
}
