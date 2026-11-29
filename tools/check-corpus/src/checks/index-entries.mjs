import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations, sourceOf } from "../corpus/inventory.mjs";
import { fieldOf, isRecord } from "../corpus/json-values.mjs";
import { planeByDirectory } from "../corpus/layout.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";

export const indexCheck = { name: checkNames.index, run };

function run(corpus) {
  const file = corpus.config.root.index;
  const index = corpus.json(file);
  if (index === undefined) return [];
  const ids = fieldOf(index, corpus.config.root.index_keys.ids);
  if (!isRecord(ids)) return [failure("index_malformed", file, say("index_ids_malformed", { ids: corpus.config.root.index_keys.ids }))];
  const listed = indexedOperations(corpus);
  return [
    ...planeFailures(corpus, ids, file),
    ...countFailures(index, ids, file, corpus.config.root.index_keys),
    ...[...listed.values()].flatMap((operation) => entryFailures(corpus, operation, file)),
    ...unlistedFolders(corpus, listed, file),
  ];
}

function planeFailures(corpus, ids, file) {
  return Object.entries(ids).flatMap(([directory, entries]) => {
    if (planeByDirectory(corpus.config, directory) === undefined) {
      return [diagnostic("index_plane_unknown", file, { directory, ids: corpus.config.root.index_keys.ids })];
    }
    return isRecord(entries) ? [] : [failure("index_malformed", file, say("index_plane_malformed", { directory, ids: corpus.config.root.index_keys.ids }))];
  });
}

function countFailures(index, ids, file, keys) {
  const total = Object.values(ids).filter(isRecord).reduce((sum, entries) => sum + Object.keys(entries).length, 0);
  const count = fieldOf(index, keys.count);
  return count === total ? [] : [diagnostic("index_count_mismatch", file, { ids: keys.ids, countKey: keys.count, count: shown(count), total })];
}

function entryFailures(corpus, operation, file) {
  const key = `${operation.plane.directory}/${operation.id}`;
  if (!corpus.isNumericName(operation.id)) return [diagnostic("index_id_invalid", file, { key })];
  const folder = corpus.tree.typeOf(key) === "directory" ? [] : [diagnostic("index_folder_missing", file, { key })];
  return [...folder, ...sourceFailures(corpus, key, sourceOf(operation), file)];
}

function sourceFailures(corpus, key, source, file) {
  const prefix = corpus.config.sources.prefix;
  if (typeof source !== "string") return [diagnostic("index_source_malformed", file, { sourceKey: corpus.config.root.index_keys.source, key })];
  if (!source.startsWith(prefix)) return [diagnostic("index_source_outside", file, { sourceKey: corpus.config.root.index_keys.source, key, source, prefix })];
  if (corpus.typeInRepository(source) !== "file") return [diagnostic("index_source_missing", file, { sourceKey: corpus.config.root.index_keys.source, key, source })];
  return [];
}

function unlistedFolders(corpus, listed, file) {
  return corpus.operations
    .filter((operation) => !listed.has(operation.folder))
    .map((operation) => diagnostic("index_folder_unlisted", operation.folder, { folder: operation.folder, file }));
}
