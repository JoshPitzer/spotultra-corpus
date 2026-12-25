import { writeJson } from "../files.mjs";
import { cacheDirectory, outputFile } from "../locations.mjs";
import { buildBaseline } from "../output/baseline.mjs";
import { readSources } from "../upstream/sources.mjs";
import { requirePages } from "../cache/manifest.mjs";
import { pagesSelected, selectedSources } from "./arguments.mjs";

export function baselineCommand(options, config) {
  const target = outputFile(options.out);
  const cache = cacheDirectory(options.cache);
  const { states, upstreamBySource } = readSources(cache, selectedSources(config, options.source), config);
  writeJson(target, buildBaseline(states, upstreamBySource, config.digests, pagesSelected(config, options.source) ? requirePages(cache, config.pages.id) : undefined));
}
