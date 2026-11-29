import { indexedOperations } from "./inventory.mjs";
import { fieldOf } from "./json-values.mjs";

export function retiredOperations(corpus) {
  const marker = corpus.config.retirement.key;
  return new Map(
    [...indexedOperations(corpus)]
      .filter(([, operation]) => fieldOf(operation.entry, marker) !== undefined)
      .map(([key, operation]) => [key, { ...operation, marker: operation.entry[marker] }]),
  );
}

export function planeIdOf(config) {
  const numeric = new RegExp(config.numeric_name);
  return (value) => {
    if (typeof value !== "string") return null;
    const [directory, id, ...rest] = value.split("/");
    const known = config.planes.some((plane) => plane.directory === directory);
    return rest.length === 0 && known && numeric.test(id ?? "") ? value : null;
  };
}
