import { classifyCorpus, classifyExcluded, classifyNew } from "./classify.mjs";
import { exclusionIndex, exclusionReview, splitExcluded } from "./exclusions.mjs";
import { createCatalogue, matchOperations } from "./match.mjs";
import { replacementCandidates } from "./replacements.mjs";

function previousCatalogues(release, sources, previous) {
  if (!previous) return null;
  return sources
    .filter((source) => previous.sources[source.id])
    .map((source) => createCatalogue(release, source, new Map(Object.entries(previous.sources[source.id].operations))));
}

export function runComparison({ sources, release, settings, corpus, upstreamBySource, previous, asOf }) {
  const catalogues = sources.filter((source) => upstreamBySource.has(source.id)).map((source) => createCatalogue(release, source, upstreamBySource.get(source.id)));
  const context = { release, sources, settings, asOf, previous: previousCatalogues(release, sources, previous) };
  const { pairs, unmatched } = matchOperations(release, corpus, catalogues);
  const exclusions = exclusionIndex(sources);
  const { kept, excluded } = splitExcluded(unmatched, exclusions);
  const classified = classifyCorpus(pairs, context);
  const fresh = classifyNew(kept, context);
  const upstreamRecords = [...upstreamBySource.values()].flatMap((byKey) => [...byKey.values()]);
  const replacements = replacementCandidates(classified, fresh, upstreamRecords, context);
  return { classified, fresh, excluded: classifyExcluded(excluded, exclusions), exclusionReview: exclusionReview(exclusions, pairs, upstreamBySource, corpus), replacements };
}
