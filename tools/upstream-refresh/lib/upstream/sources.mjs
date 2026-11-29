import { sourceDirectory } from "../cache/layout.mjs";
import { verifiedState } from "../cache/verify.mjs";
import { loadUpstream } from "./catalogue.mjs";
import { availableVersions } from "./source-files.mjs";

export function readSources(cache, sources, config) {
  const states = {};
  const upstreamBySource = new Map();
  const notes = {};
  for (const source of sources) {
    const state = verifiedState(cache, source, config.fetch);
    const directory = sourceDirectory(cache, source.id);
    states[source.id] = state;
    const records = loadUpstream(source, state, directory, config);
    upstreamBySource.set(source.id, new Map(records.map((record) => [record.key, record])));
    if (source.files?.version) notes[source.id] = { pinnedVersion: source.files.version, newerVersions: availableVersions(source, directory) };
  }
  return { states, upstreamBySource, notes };
}
