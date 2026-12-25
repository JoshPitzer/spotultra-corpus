import { documents } from "../config/policy.mjs";
import { CLASSES, EXCLUDED } from "../vocabulary.mjs";
import { stateSummary } from "./inputs.mjs";

function counts(planes, classified, fresh, excluded) {
  const summary = {};
  for (const plane of planes) summary[plane] = { ...Object.fromEntries(CLASSES.map((name) => [name, 0])), [EXCLUDED]: 0 };
  for (const record of [...classified, ...fresh]) summary[record.plane][record.class] += 1;
  for (const record of excluded) summary[record.plane][EXCLUDED] += 1;
  return summary;
}

function corpusCounts(planes, classified) {
  return Object.fromEntries(planes.map((plane) => [plane, classified.filter((record) => record.plane === plane).length]));
}

function configurationSummary(states, digests, previous) {
  return Object.fromEntries(
    Object.keys(states).map((id) => {
      const before = previous ? previous.configuration?.[id] ?? null : null;
      return [id, { digest: digests[id], previous: before, matchesPrevious: before === null ? null : before === digests[id] }];
    }),
  );
}

function previousSummary(previous, previousFile) {
  if (!previous) return null;
  return { file: previousFile, sources: Object.fromEntries(Object.entries(previous.sources).map(([id, entry]) => [id, stateSummary(entry.state)])) };
}

export function buildResult({ planes, states, digests, previous, previousFile, asOf, acceptedDrops, comparison, notes, pages }) {
  const { classified, fresh, excluded, exclusionReview, replacements } = comparison;
  return {
    document: documents.comparison,
    asOf,
    inputs: {
      corpus: corpusCounts(planes, classified),
      sources: Object.fromEntries(Object.entries(states).map(([id, state]) => [id, stateSummary(state)])),
      previous: previousSummary(previous, previousFile),
      acceptedDrops: acceptedDrops.length ? acceptedDrops : undefined,
    },
    configuration: configurationSummary(states, digests, previous),
    summary: counts(planes, classified, fresh, excluded),
    operations: classified,
    new: fresh,
    excluded,
    exclusionReview,
    replacements,
    notes,
    pages,
  };
}
