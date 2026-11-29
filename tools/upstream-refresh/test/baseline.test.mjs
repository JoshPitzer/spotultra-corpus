import assert from "node:assert/strict";
import { test } from "node:test";
import { operationDrops } from "../lib/compare/drops.mjs";
import { buildBaseline } from "../lib/output/baseline.mjs";
import { asOfDate, stateSummary } from "../lib/output/inputs.mjs";
import { baselineOf, catalogue, upstreamRecord } from "./records.mjs";

test("a baseline records each source's state, operations, duplicates and configuration digest", () => {
  const duplicate = { file: "b/swagger.json" };
  const records = [upstreamRecord("GET", "/v1/b", { duplicates: [duplicate], onlyInVersion: "2027-01-01" }), upstreamRecord("GET", "/v1/a")];
  const state = { kind: "git", commit: "abc" };
  const baseline = buildBaseline({ specs: state, other: state }, new Map([["specs", catalogue(records)], ["other", catalogue([])]]), { specs: "d1", other: "d2" });
  assert.equal(baseline.document, "upstream-refresh-baseline");
  assert.deepEqual(Object.keys(baseline.sources), ["other", "specs"]);
  assert.deepEqual(baseline.configuration, { other: "d2", specs: "d1" });
  assert.deepEqual(baseline.sources.specs.operations["GET /v1/b"].duplicates, [duplicate]);
  assert.equal(baseline.sources.specs.operations["GET /v1/b"].onlyInVersion, "2027-01-01");
  assert.equal(baseline.sources.specs.operations["GET /v1/a"].source, undefined);
  assert.deepEqual(baseline.sources.specs.state, state);
});

test("the as-of date is the latest commit or retrieval date, never the clock", () => {
  const states = { a: { kind: "git", committed: "2026-11-10T23:30:00-05:00" }, b: { kind: "learn", retrieved: "2026-11-09" }, c: { kind: "git", committed: "2026-08-25T10:00:00Z" } };
  assert.equal(asOfDate(states), "2026-11-10");
  assert.equal(asOfDate({ b: states.b }), "2026-11-09");
});

test("a Learn state is summarised by page count and digest", () => {
  const summary = stateSummary({ kind: "learn", toc: "t", retrieved: "2026-11-14", pages: { b: "2", a: "1" } });
  assert.equal(summary.pages, 2);
  assert.equal(summary.digest, stateSummary({ kind: "learn", toc: "t", retrieved: "2026-11-14", pages: { a: "1", b: "2" } }).digest);
  assert.deepEqual(stateSummary({ kind: "git", commit: "c" }), { kind: "git", commit: "c" });
});

test("a fall in a source's operation count beyond the configured share is reported", () => {
  const previous = baselineOf({ specs: Array.from({ length: 10 }, (_, index) => upstreamRecord("GET", `/v1/${index}`)), other: [upstreamRecord("GET", "/v1/x")] });
  const now = (count) => new Map([["specs", catalogue(Array.from({ length: count }, (_, index) => upstreamRecord("GET", `/v1/${index}`)))], ["fresh", catalogue([])]]);
  assert.deepEqual(operationDrops(previous, now(8), 0.25), []);
  assert.deepEqual(operationDrops(previous, now(7), 0.25), [{ source: "specs", previous: 10, current: 7 }]);
  assert.deepEqual(operationDrops(previous, now(0), 0.25), [{ source: "specs", previous: 10, current: 0 }]);
  assert.deepEqual(operationDrops(null, now(0), 0.25), []);
});
