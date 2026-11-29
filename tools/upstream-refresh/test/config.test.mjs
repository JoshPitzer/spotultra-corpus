import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { loadConfig, sourceById } from "../lib/config.mjs";
import { configurationDigests } from "../lib/config/digest.mjs";
import { configurationProblems } from "../lib/config/validate.mjs";
import { readJson } from "../lib/files.mjs";
import { toolRoot } from "../lib/locations.mjs";
import { fixtures, withTemporary, write } from "./helpers.mjs";

const real = readJson(path.join(toolRoot, "config.json"));

function variant(change) {
  const copy = structuredClone(real);
  change(copy);
  return copy;
}

test("the shipped configuration is valid and compiles its patterns from the release vocabulary", () => {
  assert.deepEqual(configurationProblems(real), []);
  const config = loadConfig();
  assert.equal(config.release.names, "beta|preview");
  assert.ok(config.release.switchPattern.test("preview=false"));
  assert.ok(config.lifecycle.deprecation[0].test("This preview API will be deprecated"));
  assert.equal(sourceById(config, "power-bi-learn").kind, "learn");
  assert.throws(() => sourceById(config, "nope"), /Unknown source nope; known: fabric-rest-api-specs/);
});

test("invalid sources are reported with the source and the reason", () => {
  const problems = configurationProblems(
    variant((config) => {
      config.sources[0].kind = "svn";
      config.sources[1].pageBase = "https://learn.example.test/no-slash";
      config.sources[2].ref = "--upload-pack=x";
      config.sources[2].files = { list: ["a/b.json"], version: "1" };
      config.sources[3].compare = ["colour"];
      config.sources[3].id = "fabric-rest-api-specs";
      config.sources[0].derived = { a: "b" };
    }),
  );
  assert.deepEqual(problems, [
    "sources[0] (fabric-rest-api-specs): kind svn is unknown",
    "sources[0] (fabric-rest-api-specs): format swagger does not fit kind svn",
    "sources[0] (fabric-rest-api-specs): derived is allowed only with operation-id matching",
    "sources[1] (power-bi-learn): pageBase must be an http(s) URL ending in /",
    "sources[2] (azure-storage-specs): ref must start with a letter, digit or underscore and contain only letters, digits and . _ / -",
    "sources[2] (azure-storage-specs): files needs a glob, or a list whose entries contain /{version}/",
    "sources[3] (fabric-rest-api-specs): id must be unique, lowercase letters, digits and -",
    "sources[3] (fabric-rest-api-specs): compare lists an unknown aspect: colour",
  ]);
});

test("missing or out-of-range settings are reported", () => {
  const problems = configurationProblems(
    variant((config) => {
      delete config.formats.swagger;
      config.fetch.retries = 0;
      config.comparison.maximumDropShare = 2;
      config.release.switches = ["Beta"];
    }),
  );
  assert.deepEqual(problems, [
    "release.switches needs lowercase words",
    "formats.swagger needs longRunning and discriminatorValue",
    "fetch needs retries of at least 1 and whole backoffMs, requestTimeoutMs and gitTimeoutMs",
    "comparison.maximumDropShare must be above 0 and at most 1",
  ]);
  assert.deepEqual(configurationProblems(null), ["the configuration is not an object"]);
});

test("an invalid pattern names its place", async () => {
  await withTemporary((directory) => {
    const file = write(directory, "config.json", variant((config) => {
      config.lifecycle.noticePatterns = ["(unclosed"];
    }));
    assert.throws(() => loadConfig(file), /lifecycle\.noticePatterns\[0\] is not a valid regular expression/);
    const invalid = write(directory, "invalid.json", variant((config) => {
      config.sources[0].plane = "nowhere";
    }));
    assert.throws(() => loadConfig(invalid), /is not a valid configuration:\n- sources\[0\] \(fabric-rest-api-specs\): plane nowhere is not in planes/);
  });
});

test("the configuration digest follows classification settings, not fetch settings", () => {
  const digests = configurationDigests(real);
  assert.deepEqual(configurationDigests(variant((config) => {
    config.sources[0].ref = "release";
    config.sources[1].requestIntervalMs = 5;
    config.fetch.retries = 9;
    config.comparison.maximumDropShare = 0.5;
  })), digests);
  const pattern = configurationDigests(variant((config) => {
    config.lifecycle.noticePatterns.push("^#+ *retirement");
  }));
  assert.ok(Object.keys(digests).every((id) => pattern[id] !== digests[id]));
  const aspect = configurationDigests(variant((config) => {
    config.sources[1].compare.pop();
  }));
  assert.deepEqual(Object.keys(digests).filter((id) => aspect[id] !== digests[id]), ["power-bi-learn"]);
  assert.notDeepEqual(configurationDigests(variant((config) => {
    config.comparison.rulesVersion += 1;
  })), digests);
});

test("the test fixture configuration is valid", () => {
  assert.deepEqual(configurationProblems(readJson(path.join(fixtures, "config.json"))), []);
});
