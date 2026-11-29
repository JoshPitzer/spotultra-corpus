import { fieldOf, findKey } from "./json-values.mjs";

export function sourceAnnotations(corpus) {
  const { id_key: idKey, plane_key: planeKey } = corpus.config.sources;
  return new Map(
    corpus.sources
      .files()
      .filter((file) => file.endsWith(".json") && !corpus.sources.isInvalidJson(file))
      .map((file) => [
        file,
        findKey(corpus.sources.json(file), idKey).map(({ value, holder }) => ({ plane: fieldOf(holder, planeKey), id: value, holder })),
      ]),
  );
}

export const annotates = (annotation, operation) => annotation.plane === operation.plane.name && annotation.id === operation.id;
