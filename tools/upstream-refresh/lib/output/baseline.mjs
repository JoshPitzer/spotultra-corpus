import { documents } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";

export const BASELINE_DOCUMENT = documents.baseline;

function baselineRecord(record) {
  return {
    operationId: record.operationId,
    method: record.method,
    pathKey: record.pathKey,
    signature: record.signature,
    lifecycle: record.lifecycle,
    evidence: record.evidence,
    onlyInVersion: record.onlyInVersion,
    duplicates: record.duplicates,
  };
}

export function buildBaseline(states, upstreamBySource, digests, pages) {
  const sources = {};
  const configuration = {};
  for (const id of [...upstreamBySource.keys()].sort(byCodeUnit)) {
    const operations = {};
    for (const record of upstreamBySource.get(id).values()) operations[record.key] = baselineRecord(record);
    sources[id] = { state: states[id], operations };
    configuration[id] = digests[id];
  }
  return { document: BASELINE_DOCUMENT, configuration, sources, ...(pages ? { pages } : {}) };
}
