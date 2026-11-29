import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { loadConfig } from "../lib/config.mjs";
import { readCorpus } from "../lib/corpus/read.mjs";
import { loadUpstream } from "../lib/upstream/catalogue.mjs";
import { createResolver, swaggerOperations } from "../lib/upstream/swagger.mjs";
import { fixtures, withTemporary, write } from "./helpers.mjs";

test("refresh readers use the shared Swagger methods, sections, long-running flags and discriminator key", async (t) => {
  const shared = fileURLToPath(new URL("../../shared/swagger/config.json", import.meta.url));
  const read = fs.readFileSync;
  const words = JSON.parse(read(shared, "utf8"));
  const normal = loadConfig();
  const substituted = { ...words, methods: ["options"], pathSections: ["fixturePaths"], longRunning: ["fixtureAsync"], discriminatorValue: "fixtureKind" };
  fs.readFileSync = function (file, ...args) {
    if ((file instanceof URL ? fileURLToPath(file) : file) === shared) return JSON.stringify(substituted);
    return read.call(this, file, ...args);
  };
  syncBuiltinESMExports();
  t.after(() => { fs.readFileSync = read; syncBuiltinESMExports(); });
  const config = loadConfig();
  const source = config.sources.find((candidate) => candidate.format === "swagger");
  assert.notEqual(normal.digests[source.id], config.digests[source.id]);
  await withTemporary(async (root) => {
    write(root, "api/common.json", read(path.join(fixtures, "swagger", "common.json"), "utf8"));
    const original = JSON.parse(read(path.join(fixtures, "swagger", "polymorphic.json"), "utf8"));
    const entry = Object.values(original.paths).find((item) => item.post).post;
    const definitions = original.definitions;
    for (const schema of Object.values(definitions)) {
      if (Object.hasOwn(schema, words.discriminatorValue)) {
        schema.fixtureKind = "fixture-" + schema[words.discriminatorValue];
        delete schema[words.discriminatorValue];
      }
    }
    for (const flag of words.longRunning) delete entry[flag];
    Object.assign(entry, { fixtureAsync: true, [config.corpus.annotations.id]: "1", [config.corpus.annotations.plane]: config.planes[source.plane].specPlane });
    const file = write(root, "api/swagger.json", { ...original, definitions, paths: { "/old": { options: entry } }, fixturePaths: { "/widgets": { get: entry, options: entry } } });
    const direct = swaggerOperations(file, createResolver());
    assert.deepEqual(direct.map(({ pointer, method }) => [pointer, method]), [['fixturePaths["/widgets"].options', "OPTIONS"]]);
    write(root, config.corpus.index, { ids: { [source.plane]: { 1: { path: "api/swagger.json" } } } });
    write(root, path.join(source.plane, "1", config.corpus.contract), { method: "OPTIONS", path: "/widgets", operation: entry.operationId });
    const raw = JSON.parse(read(new URL("../config.json", import.meta.url), "utf8"));
    for (const inline of [{}, { longRunning: words.longRunning, discriminatorValue: words.discriminatorValue }, words]) {
      raw.formats.swagger = inline;
      const loaded = loadConfig(write(root, "settings.json", raw));
      assert.deepEqual(loaded.digests, config.digests);
      const records = loadUpstream({ ...source, files: { glob: "api/*.json" } }, { commit: "fixture" }, root, loaded);
      assert.equal(records.length, 1);
      const [record] = records;
      assert.equal(record.method, "OPTIONS");
      assert.equal(record.signature.longRunning, true);
      assert.ok(record.signature.subtypes.body.some((member) => member.startsWith("fixture-")));
      const [corpus] = readCorpus(root, loaded);
      assert.equal(corpus.spec.pointer, direct[0].pointer);
      assert.deepEqual(corpus.signature, record.signature);
    }
  });
});
