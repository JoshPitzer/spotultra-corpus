import { writeFileSync } from "node:fs";
import path from "node:path";
import { fill } from "../../../shared/template.mjs";
import { readOperations } from "../corpus/operations.mjs";
import { fetchPages } from "../reference/fetch.mjs";
import { citedReferenceUrls } from "../reference/urls.mjs";

export async function reference(options, config, fetcher) {
  if (!options.out) throw new Error(fill(config.messages.output_required, config.optionNames));
  const relative = path.relative(options.corpus, options.out);
  if (!relative.startsWith("..") && !path.isAbsolute(relative)) throw new Error(fill(config.messages.output_inside, config.optionNames));
  const urls = citedReferenceUrls(options.corpus, readOperations(options.corpus, config), config);
  const { pages, missing } = await fetchPages(urls, fetcher, config);
  const sorted = Object.fromEntries(Object.keys(pages).sort().map((url) => [url, pages[url]]));
  writeFileSync(options.out, `${JSON.stringify(sorted, null, 2)}\n`);
  return { urls: urls.length, fetched: Object.keys(sorted).length, missing };
}
