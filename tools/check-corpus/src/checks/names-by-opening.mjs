import { checkNames } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";
import { shapeOf } from "./shape.mjs";

export const namesByOpeningCheck = { name: checkNames.namesByOpening, run };

function run(corpus) {
  const settings = corpus.config.names_by_opening;
  return corpus.operations.flatMap((operation) => {
    const file = contractFile(corpus.config, operation.folder);
    const variants = fieldOf(fieldOf(corpus.json(file), settings.response), settings.variants);
    if (!Array.isArray(variants)) return [];
    return variants.flatMap((variant, position) => variantFailures(variant, `${settings.response}.${settings.variants}[${position}]`, file, settings, corpus.config.shape_types));
  });
}

function variantFailures(variant, location, file, settings, types) {
  const entries = fieldOf(variant, settings.key);
  if (entries === undefined) return [];
  const type = fieldOf(fieldOf(variant, settings.root), settings.type);
  const root = type === settings.binary ? [] : [diagnostic("names_by_opening_root", file, { location, type: shown(type), expected: shown(settings.binary) })];
  const shape = shapeOf({ [settings.key]: entries }, settings.holder, location, settings, types);
  if (shape.length > 0) return [...root, ...shape.map((message) => failure("names_by_opening_shape", file, message))];
  const openings = entries.map((entry) => entry[settings.opening]);
  const hidden = openings.flatMap((opening, position) => {
    const first = openings.findIndex((earlier) => opening.startsWith(earlier));
    return first < position ? [diagnostic("names_by_opening_hidden", file, { location, key: settings.key, position, first })] : [];
  });
  return [...root, ...hidden];
}
