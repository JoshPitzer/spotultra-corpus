import assert from "node:assert/strict";
import { test } from "node:test";
import { nextId, setIndexEntry } from "../lib/corpus/index-file.mjs";
import { latestTimestamp, utcTimestamp } from "../lib/time.mjs";

const index = { generated_at: "2026-08-01T00:00:00Z", count: 2, ids: { fabric: { 1: { path: "a", last_updated: "2026-08-01T00:00:00Z" }, 226: { path: "a", last_updated: "2026-08-01T00:00:00Z" } } } };

test("allocates past the highest id and past reserved ids", () => {
  assert.equal(nextId(index, "fabric", {}), "227");
  assert.equal(nextId(index, "fabric", { fabric: ["227"] }), "228");
  assert.notEqual(nextId(index, "fabric", { fabric: ["227"] }), "227");
});

test("adds an entry in numeric order and keeps the count and date true", () => {
  const next = setIndexEntry(index, "fabric", "30", { path: "b", last_updated: "2026-11-10T00:00:00Z" }, ["fabric", "power-bi"]);
  assert.deepEqual(Object.keys(next.ids.fabric), ["1", "30", "226"]);
  assert.equal(next.count, 3);
  assert.equal(next.generated_at, "2026-11-10T00:00:00Z");
  assert.equal(setIndexEntry(index, "fabric", "1", { path: "a", last_updated: "2026-01-01T00:00:00Z" }, ["fabric"]).generated_at, "2026-08-01T00:00:00Z");
});

test("compares timestamps as times, not as strings, and writes them in UTC", () => {
  const next = setIndexEntry(index, "fabric", "30", { path: "b", last_updated: utcTimestamp("2026-08-01T01:00:00+05:00") }, ["fabric"]);
  assert.equal(next.ids.fabric["30"].last_updated, "2026-07-31T20:00:00Z");
  assert.equal(next.generated_at, "2026-08-01T00:00:00Z");
  assert.equal(latestTimestamp(["2026-11-11T01:00:00Z", "2026-11-10T23:00:00-05:00"]), "2026-11-10T23:00:00-05:00");
  assert.equal(utcTimestamp("2026-11-10T22:36:27Z"), "2026-11-10T22:36:27Z");
  assert.throws(() => utcTimestamp("not a time"), /not a timestamp/);
});
