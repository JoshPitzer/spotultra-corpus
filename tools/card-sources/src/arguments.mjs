import path from "node:path";
import { fill } from "../../shared/template.mjs";
import { loadConfig } from "./config.mjs";

export function parseArguments(argv, defaults, config = loadConfig()) {
  const { commands, valued, flags, paths } = config.cli;
  const [command, ...rest] = argv;
  if (!Object.values(commands).includes(command)) throw new Error(fill(config.messages.usage, { commands: Object.values(commands).join("|") }));
  const options = { command, corpus: defaults.corpus, docs: null, reference: null, operations: null, out: null, detail: false };
  for (let index = 0; index < rest.length; index += 1) {
    const flag = rest[index];
    if (flags[flag]) options[flags[flag]] = true;
    else if (valued[flag] && rest[index + 1] !== undefined) options[valued[flag]] = rest[(index += 1)];
    else throw new Error(fill(config.messages.option, { flag }));
  }
  return Object.fromEntries(Object.entries(options).map(([key, value]) => [key, paths.includes(key) && value ? path.resolve(value) : value]));
}
