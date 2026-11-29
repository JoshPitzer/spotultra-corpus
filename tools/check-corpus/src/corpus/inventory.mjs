import { fieldOf, isRecord } from "./json-values.mjs";
import { definitionFile, mappingFile } from "./layout.mjs";

export function indexedOperations(corpus) {
  const ids = fieldOf(corpus.json(corpus.config.root.index), corpus.config.root.index_keys.ids);
  const operations = new Map();
  if (!isRecord(ids)) return operations;
  for (const plane of corpus.config.planes) {
    if (!isRecord(ids[plane.directory])) continue;
    for (const [id, entry] of Object.entries(ids[plane.directory])) {
      operations.set(`${plane.directory}/${id}`, { plane, id, entry, source: fieldOf(entry, corpus.config.root.index_keys.source) });
    }
  }
  return operations;
}

export const sourceOf = (operation) => operation.source;

export const definitionType = (definition, keys) => fieldOf(definition, keys.type);

export function enumDefinitions(corpus) {
  return new Map(
    corpus.enums
      .map((enumeration) => [Number(enumeration.id), definitionFile(corpus.config, enumeration.folder)])
      .filter(([, file]) => corpus.tree.typeOf(file) === "file")
      .map(([id, file]) => [id, corpus.json(file)]),
  );
}

export function enumUsage(corpus) {
  return new Map(
    corpus.enums
      .map((enumeration) => {
        const file = mappingFile(corpus.config, enumeration.folder);
        return [Number(enumeration.id), { file, usage: fieldOf(corpus.json(file), corpus.config.enum.mapping_keys.usage) }];
      })
      .filter(([, mapping]) => Array.isArray(mapping.usage)),
  );
}
