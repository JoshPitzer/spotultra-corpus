import { corpusFlag, say } from "./diagnostics.mjs";
import path from "node:path";


export function parseArguments(argv, defaults) {
  const options = { ...defaults };
  for (let position = 0; position < argv.length; position += 2) {
    const flag = argv[position];
    const value = argv[position + 1];
    if (flag !== corpusFlag) throw new Error(say("unknown_argument", { flag }));
    if (value === undefined) throw new Error(say("directory_required", { corpusFlag }));
    options.corpus = path.resolve(value);
  }
  return options;
}
