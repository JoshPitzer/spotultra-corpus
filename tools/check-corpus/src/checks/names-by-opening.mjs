import { checkNames } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";
import { at, typeOf } from "./shape.mjs";

export const namesByOpeningCheck = { name: checkNames.namesByOpening, run };

function run(corpus) {
  const { names_by_opening: settings, shape_types: types, operation: { contract_keys: keys } } = corpus.config;
  return corpus.operations.flatMap((operation) => {
    const file = contractFile(corpus.config, operation.folder);
    const variants = fieldOf(fieldOf(corpus.json(file), keys.response), keys.variants);
    if (!Array.isArray(variants)) return [];
    return variants.flatMap((variant, position) => variantFailures(variant, `${keys.response}.${keys.variants}[${position}]`, file, { settings, types, keys }));
  });
}

function variantFailures(variant, location, file, { settings, types, keys }) {
  const entries = fieldOf(variant, settings.key);
  if (entries === undefined) return [];
  const type = fieldOf(fieldOf(variant, keys.root), keys.type);
  const root = type === settings.binary ? [] : [diagnostic("names_by_opening_root", file, { location, type: shown(type), expected: shown(settings.binary) })];
  const shape = typeOf(entries, settings.entries, at(location, settings.key), settings, types);
  if (shape.length > 0) return [...root, ...shape.map((message) => failure("names_by_opening_shape", file, message))];
  const openings = entries.map((entry) => entry[settings.opening]);
  const hidden = openings.flatMap((opening, position) => {
    const first = openings.findIndex((earlier) => opening.startsWith(earlier));
    return first < position ? [diagnostic("names_by_opening_hidden", file, { location, key: settings.key, position, first })] : [];
  });
  return [...root, ...hidden];
}
