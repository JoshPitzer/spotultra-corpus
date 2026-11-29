import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { loadConfig } from "../lib/config.mjs";
import { configurationDigests } from "../lib/config/digest.mjs";
import { configurationProblems } from "../lib/config/validate.mjs";
import { readCorpus } from "../lib/corpus/read.mjs";
import { readJson } from "../lib/files.mjs";
import { fixtures, withTemporary, write } from "./helpers.mjs";

test("refresh reads the relocated index and contracts and finds operations by both renamed annotations", () => withTemporary(async (root) => {
  const settings = readJson(new URL("../config.json", import.meta.url));
  const layout = readJson(new URL("../../shared/corpus-layout/config.json", import.meta.url));
  const source = path.join(fixtures, "corpus");
  const expected = readCorpus(source, loadConfig());
  const index = readJson(path.join(source, layout.paths.index));
  const moved = {
    ...layout,
    paths: { ...layout.paths, index: "catalog/operations.json", contract: "published/schema.json" },
    annotations: { id: "fixture-id", plane: "fixture-plane" },
  };
  settings.corpus.layout = write(root, "settings/layout.json", moved);
  settings.corpus.index = "obsolete-index.json";
  settings.corpus.contract = "obsolete-contract.json";
  settings.corpus.annotations = { id: "obsolete-id", plane: "obsolete-plane" };
  const config = loadConfig(write(root, "settings/refresh.json", settings));
  assert.deepEqual(configurationProblems(settings), []);
  assert.deepEqual(config.digests, configurationDigests(settings));
  assert.notDeepEqual(config.digests, loadConfig().digests);
  write(root, moved.paths.index, index);
  const specs = new Set();
  for (const [plane, entries] of Object.entries(index.ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      write(root, path.join(plane, id, moved.paths.contract), readJson(path.join(source, plane, id, layout.paths.contract)));
      specs.add(entry.path);
    }
  }
  for (const file of specs) {
    const spec = readJson(path.join(source, file));
    for (const section of config.formats.swagger.pathSections) {
      for (const item of Object.values(spec[section] ?? {})) {
        for (const method of config.formats.swagger.methods) {
          const operation = item[method];
          if (!operation) continue;
          for (const key of Object.keys(moved.annotations)) {
            operation[moved.annotations[key]] = operation[layout.annotations[key]];
            delete operation[layout.annotations[key]];
          }
        }
      }
    }
    write(root, file, spec);
  }
  assert.equal(expected.length, 2);
  assert.deepEqual(readCorpus(root, config), expected);
}));
