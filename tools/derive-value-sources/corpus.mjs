import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fail, readJson } from "./files.mjs";
import { CONFIG, LAYOUT, NUMERIC_NAME, PLANE_DIRECTORY } from "./settings.mjs";

export function loadCorpus(root) {
  const index = readJson(path.join(root, LAYOUT.paths.index));
  if (index.ids === null || typeof index.ids !== "object" || Array.isArray(index.ids)) fail("index_ids_invalid");
  const operations = new Map();
  const specPaths = new Map();
  const retired = new Set();
  for (const [planeDirectory, ids] of Object.entries(index.ids)) {
    if (!Object.values(PLANE_DIRECTORY).includes(planeDirectory)) fail("index_plane_invalid", planeDirectory);
    if (ids === null || typeof ids !== "object" || Array.isArray(ids)) fail("index_ids_invalid", planeDirectory);
    for (const id of Object.keys(ids)) {
      if (!NUMERIC_NAME.test(id)) fail("index_id_invalid", `${planeDirectory}/${id}`);
      const key = `${planeDirectory}/${id}`;
      const directory = path.join(root, planeDirectory, id);
      operations.set(key, { key, outputFile: path.join(directory, LAYOUT.paths.valueSource), contract: readJson(path.join(directory, LAYOUT.paths.contract)) });
      specPaths.set(key, ids[id]?.path);
      if (isRetired(ids[id], key)) retired.add(key);
    }
  }
  const enumDirectories = readdirSync(path.join(root, LAYOUT.paths.enumDirectory)).filter((entry) => NUMERIC_NAME.test(entry));
  const definitions = enumDirectories.map((entry) => [Number(entry), readJson(path.join(root, LAYOUT.paths.enumDirectory, entry, LAYOUT.paths.enumFiles.definition))]);
  const enumValues = new Map(definitions.map(([id, definition]) => [id, definition.values]));
  const enumKnownValues = new Map(definitions.map(([id, definition]) => [id, knownValues(definition)]));
  const live = new Map([...operations].filter(([key]) => !retired.has(key)));
  for (const op of live.values()) op.evidenceCard = readFileSync(path.join(root, op.key, `${CONFIG.omissions.evidence_card}.md`), "utf8");
  const { items } = readJson(path.join(root, LAYOUT.paths.itemIndex));
  return { operations, live, retired, items, enumIds: new Set(enumValues.keys()), enumValues, enumKnownValues, enumDirectories, specPaths, planes: Object.keys(index.ids) };
}

function knownValues(definition) {
  return definition.deprecated_values === undefined ? definition.values : [...definition.values, ...definition.deprecated_values.map((entry) => entry.value)];
}

export function allowedValues(corpus, { enum_ref: enumRef, values }) {
  return (enumRef === undefined ? values : corpus.enumKnownValues.get(enumRef)) ?? [];
}

function isRetired(entry, key) {
  if (entry?.retired === undefined) return false;
  if (entry.retired === null || typeof entry.retired !== "object" || Array.isArray(entry.retired)) fail("index_retired_invalid", key);
  return true;
}
