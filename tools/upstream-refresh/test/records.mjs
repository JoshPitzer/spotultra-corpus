import { comparePages } from "../lib/compare/pages.mjs";
import { matchKey } from "../lib/compare/keys.mjs";
import { runComparison } from "../lib/compare/run.mjs";
import { buildResult } from "../lib/output/result.mjs";
import { config } from "./helpers.mjs";

const fabric = { id: "specs", plane: "fabric", kind: "git", format: "swagger", match: "path-with-query", compare: ["parameters", "body", "responses", "longRunning", "preview", "subtypes", "notice"] };
const plain = { deprecated: false, preview: false };

export function signature(overrides = {}) {
  return { parameters: [], body: [], responses: { 200: ["value"] }, longRunning: false, subtypes: { body: [], responses: {} }, ...overrides };
}

export function corpusOperation(id, method, pathKey, overrides = {}) {
  return {
    plane: "fabric",
    id,
    operationId: `Op_${id}`,
    method,
    contractPath: pathKey.split("?")[0],
    pathKey,
    signature: signature(),
    lifecycle: plain,
    spec: { file: "specs/widgets.json", pointer: `paths["${pathKey}"].get`, lastUpdated: "2026-08-02T00:00:00Z" },
    ...overrides,
  };
}

export function upstreamRecord(method, pathKey, overrides = {}, source = fabric) {
  const record = { operationId: null, method, pathKey, signature: signature(), lifecycle: plain, evidence: { file: "x/swagger.json", url: `https://example.test${pathKey}` }, ...overrides };
  return { ...record, source: source.id, plane: source.plane, key: matchKey(source.match, record) };
}

export function catalogue(records) {
  return new Map(records.map((record) => [record.key, record]));
}

export function baselineOf(recordsBySource, configuration) {
  const sources = Object.fromEntries(
    Object.entries(recordsBySource).map(([id, records]) => [id, { state: { kind: "git", commit: "aaa", committed: "2026-08-25T00:00:00Z" }, operations: Object.fromEntries(records.map((record) => [record.key, record])) }]),
  );
  return { document: "upstream-refresh-baseline", ...(configuration ? { configuration } : {}), sources };
}

export function compare({ sources = [fabric], corpus, upstream, previous = null, asOf = "2026-11-13" }) {
  return runComparison({ sources, release: config.release, settings: config.comparison, corpus, upstreamBySource: new Map(Object.entries(upstream).map(([id, records]) => [id, catalogue(records)])), previous, asOf });
}

export function result(options, extra = {}) {
  const comparison = compare(options);
  const ids = (options.sources ?? [fabric]).map((source) => source.id);
  return buildResult({
    pages: comparePages([], { retrieved: "2026-11-13", pages: {} }),
    planes: ["fabric"],
    states: Object.fromEntries(ids.map((id) => [id, { kind: "git", repository: "https://example.test/specs.git", ref: "main", commit: "bbb", committed: "2026-11-10T00:00:00Z" }])),
    digests: Object.fromEntries(ids.map((id) => [id, "digest-now"])),
    previous: options.previous ?? null,
    previousFile: options.previous ? "baseline/previous.json" : null,
    asOf: options.asOf ?? "2026-11-13",
    acceptedDrops: [],
    comparison,
    notes: {},
    ...extra,
  });
}

export function classes(records) {
  return Object.fromEntries(records.map((record) => [record.id, record.class]));
}
