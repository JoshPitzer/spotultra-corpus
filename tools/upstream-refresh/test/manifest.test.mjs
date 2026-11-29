import assert from "node:assert/strict";
import { test } from "node:test";
import { readManifest } from "../lib/cache/manifest.mjs";
import { recordSource, requireSource } from "../lib/fetch/manifest.mjs";
import { readJson } from "../lib/files.mjs";
import { withTemporary, write } from "./helpers.mjs";

test("each fetch is recorded per source and read back", async () => {
  await withTemporary((cache) => {
    assert.deepEqual(readManifest(cache), { sources: {} });
    assert.throws(() => requireSource(cache, "specs"), /has not been fetched/);
    recordSource(cache, "specs", { kind: "git", commit: "abc" });
    recordSource(cache, "learn", { kind: "learn", pages: { b: "2", a: "1" } });
    assert.deepEqual(requireSource(cache, "specs"), { kind: "git", commit: "abc" });
    assert.deepEqual(Object.keys(readJson(`${cache}/manifest.json`).sources), ["learn", "specs"]);
    assert.deepEqual(Object.keys(requireSource(cache, "learn").pages), ["a", "b"]);
  });
});

test("a manifest without sources is refused", async () => {
  await withTemporary((cache) => {
    write(cache, "manifest.json", { document: "something else" });
    assert.throws(() => requireSource(cache, "specs"), /is not a cache manifest/);
  });
});
