import { writeFileSync } from "node:fs";
import { build } from "./build.mjs";
import { check } from "./check.mjs";
import { settings } from "./config.mjs";
import { loadCorpus } from "./corpus.mjs";

const commands = {
  [settings.cli.modes.build]: (corpus) => {
    const outcome = build(corpus, (file, text) => writeFileSync(file, text));
    return { report: outcome, failed: outcome.problems.length > 0 };
  },
  [settings.cli.modes.check]: (corpus) => {
    const { tracked, problems, review, unresolved } = check(corpus);
    return { report: { tracked: tracked.length, problems, review, unresolved }, failed: problems.length > 0 || review.length > 0 };
  },
};

export const run = (options) => commands[options.mode](loadCorpus(options.corpus));
