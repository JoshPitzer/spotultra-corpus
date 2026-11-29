import { messages, format } from "../config/text.mjs";
import path from "node:path";
import { runComparison } from "../compare/run.mjs";
import { operationDrops } from "../compare/drops.mjs";
import { readCorpus } from "../corpus/read.mjs";
import { writeJson, writeText } from "../files.mjs";
import { cacheDirectory, outputFile, repositoryRoot } from "../locations.mjs";
import { asOfDate } from "../output/inputs.mjs";
import { renderMarkdown } from "../output/markdown.mjs";
import { buildResult } from "../output/result.mjs";
import { readSources } from "../upstream/sources.mjs";
import { acceptedDropSources, asOfArgument, previousBaseline } from "./arguments.mjs";

function checkedDrops(previous, upstreamBySource, config, accepted) {
  const drops = operationDrops(previous, upstreamBySource, config.comparison.maximumDropShare);
  const refused = drops.filter((drop) => !accepted.has(drop.source));
  if (refused.length) {
    const listed = refused.map((drop) => `${drop.source} from ${drop.previous} to ${drop.current}`).join(", ");
    throw new Error(format(messages.compare.excessiveDrop, config.comparison.maximumDropShare * 100, listed));
  }
  return drops;
}

export function compareCommand(options, config, write) {
  const cache = cacheDirectory(options.cache);
  const previous = options.previous ? previousBaseline(options.previous) : null;
  const accepted = acceptedDropSources(config, options["accept-drop"]);
  const given = options["as-of"] === undefined ? null : asOfArgument(options["as-of"]);
  const { states, upstreamBySource, notes } = readSources(cache, config.sources, config);
  const acceptedDrops = checkedDrops(previous?.document, upstreamBySource, config, accepted);
  const corpus = readCorpus(repositoryRoot, config);
  const asOf = given ?? asOfDate(states);
  const comparison = runComparison({ sources: config.sources, release: config.release, settings: config.comparison, corpus, upstreamBySource, previous: previous?.document ?? null, asOf });
  const previousFile = previous ? path.relative(repositoryRoot, previous.file).split(path.sep).join("/") : null;
  const result = buildResult({ planes: Object.keys(config.planes), states, digests: config.digests, previous: previous?.document ?? null, previousFile, asOf, acceptedDrops, comparison, notes });
  if (options.out) writeJson(outputFile(options.out), result);
  const markdown = renderMarkdown(result);
  if (options.markdown) writeText(outputFile(options.markdown), markdown);
  else write(markdown);
}
