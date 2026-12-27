import { messages, format } from "../config/text.mjs";
import { sourceKinds } from "../config/policy.mjs";
import { sourceDirectory } from "../cache/layout.mjs";
import { fetchGit } from "../fetch/git.mjs";
import { fetchLearn } from "../fetch/learn.mjs";
import { recordPages, recordSource } from "../fetch/manifest.mjs";
import { fetchPages } from "../fetch/pages.mjs";
import { readItemPages } from "../corpus/item-pages.mjs";
import { cacheDirectory, repositoryRoot } from "../locations.mjs";
import { pagesSelected, refOverrides, selectedSources } from "./arguments.mjs";

export async function fetchCommand(options, config, write) {
  const cache = cacheDirectory(options.cache);
  const refs = refOverrides(config, options.ref);
  const selected = selectedSources(config, options.source);
  const unselected = Object.keys(refs).filter((id) => !selected.some((source) => source.id === id));
  if (unselected.length) throw new Error(format(messages.fetch.unselectedRef, unselected.join(", ")));
  const today = new Date().toISOString().slice(0, 10);
  for (const source of selected) {
    const state = source.kind === sourceKinds.git ? fetchGit(source, sourceDirectory(cache, source.id), refs[source.id] ?? source.ref, config.fetch) : await fetchLearn(source, cache, today, config);
    recordSource(cache, source.id, state);
    write(format(messages.fetch.fetched, source.id, state.commit ?? format(messages.display.pagesRetrieved, Object.keys(state.pages).length, state.retrieved)));
  }
  if (!pagesSelected(config, options.source)) return;
  const state = await fetchPages(readItemPages(repositoryRoot, config.pages), today, config);
  recordPages(cache, state);
  write(format(messages.fetch.fetched, config.pages.id, format(messages.display.pagesRetrieved, Object.keys(state.pages).length, state.retrieved)));
}
