import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { main, parseCommandLine } from "../lib/cli.mjs";
import { acceptedDropSources, asOfArgument, previousBaseline, refOverrides, selectedSources } from "../lib/commands/arguments.mjs";
import { loadConfig } from "../lib/config.mjs";
import { toolRoot } from "../lib/locations.mjs";
import { withTemporary, write } from "./helpers.mjs";

const config = loadConfig();

test("commands parse with the options they take", () => {
  assert.deepEqual(parseCommandLine([]), { help: true });
  assert.deepEqual(parseCommandLine(["compare", "--help"]), { help: true });
  const parsed = parseCommandLine(["fetch", "--cache", "/c", "--source", "power-bi-learn", "--ref", "fabric-rest-api-specs=main"]);
  assert.equal(parsed.name, "fetch");
  assert.deepEqual(parsed.values.source, ["power-bi-learn"]);
  assert.deepEqual(parseCommandLine(["compare", "--cache", "/c", "--accept-drop", "a", "--accept-drop", "b"]).values["accept-drop"], ["a", "b"]);
});

test("unknown commands, foreign options and missing options are refused", () => {
  assert.throws(() => parseCommandLine(["refresh", "--cache", "/c"]), /Unknown command refresh/);
  assert.throws(() => parseCommandLine(["fetch", "compare", "--cache", "/c"]), /Unknown command fetch compare/);
  assert.throws(() => parseCommandLine(["compare", "--cache", "/c", "--ref", "x=y"]), /compare does not take --ref/);
  assert.throws(() => parseCommandLine(["baseline", "--cache", "/c"]), /baseline needs --out/);
  assert.throws(() => parseCommandLine(["compare"]), /compare needs --cache/);
  assert.throws(() => parseCommandLine(["compare", "--cache", "/c", "--colour", "red"]), /Unknown option '--colour'/);
});

test("help is written to the given output", async () => {
  let written = "";
  await main(["--help"], (text) => {
    written += text;
  });
  assert.match(written, /^Usage, from the repository root:/);
});

test("--ref splits at the first = and validates the source and the ref", () => {
  assert.deepEqual(refOverrides(config, ["fabric-rest-api-specs=6bc50a0b", "azure-storage-specs=refs/heads/main"]), { "fabric-rest-api-specs": "6bc50a0b", "azure-storage-specs": "refs/heads/main" });
  assert.throws(() => refOverrides(config, ["fabric-rest-api-specs=main=x"]), /the ref must start with a letter/);
  assert.throws(() => refOverrides(config, ["fabric-rest-api-specs=--upload-pack=evil"]), /the ref must start with a letter/);
  assert.throws(() => refOverrides(config, ["fabric-rest-api-specs=a..b"]), /not a valid git ref name/);
  assert.throws(() => refOverrides(config, ["fabric-rest-api-specs"]), /--ref expects <source>=<ref>/);
  assert.throws(() => refOverrides(config, ["=main"]), /--ref expects <source>=<ref>/);
  assert.throws(() => refOverrides(config, ["nope=main"]), /Unknown source nope/);
  assert.throws(() => refOverrides(config, ["power-bi-learn=main"]), /is a learn source and cannot be pinned/);
  assert.throws(() => refOverrides(config, ["fabric-rest-api-specs=a", "fabric-rest-api-specs=b"]), /--ref names fabric-rest-api-specs more than once/);
});

test("--as-of must be a calendar date", () => {
  assert.equal(asOfArgument("2026-11-13"), "2026-11-13");
  for (const value of ["2026-02-30", "2026-1-1", "13/11/2026", "2026-11-13T00:00:00Z", ""]) assert.throws(() => asOfArgument(value), /--as-of expects a calendar date/, value);
});

test("--source and --accept-drop name known sources once", () => {
  assert.deepEqual(selectedSources(config).map((source) => source.id), config.sources.map((source) => source.id));
  assert.deepEqual(selectedSources(config, ["power-bi-learn"]).map((source) => source.id), ["power-bi-learn"]);
  assert.throws(() => selectedSources(config, ["power-bi-learn", "power-bi-learn"]), /--source names power-bi-learn more than once/);
  assert.deepEqual([...acceptedDropSources(config, ["power-bi-learn"])], ["power-bi-learn"]);
  assert.throws(() => acceptedDropSources(config, ["nope"]), /Unknown source nope/);
});

test("--previous must be a baseline; a baseline written before this version still loads", async () => {
  const committed = previousBaseline(path.join(toolRoot, "baseline", "2026-08-corpus-snapshot.json"));
  assert.equal(committed.document.document, "upstream-refresh-baseline");
  assert.equal(committed.document.configuration, undefined);
  await withTemporary((directory) => {
    assert.throws(() => previousBaseline(write(directory, "c.json", { document: "upstream-refresh-comparison" })), /is a comparison result, not a baseline/);
    assert.throws(() => previousBaseline(write(directory, "x.json", { sources: {} })), /is not a baseline: its document field is undefined/);
    assert.throws(() => previousBaseline(write(directory, "s.json", { document: "upstream-refresh-baseline", sources: { a: { operations: {} } } })), /has a source a without a state and an operations object/);
    assert.throws(() => previousBaseline(write(directory, "bad.json", "{")), /Invalid JSON/);
  });
});
