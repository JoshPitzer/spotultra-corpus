import { checkNames } from "../diagnostics.mjs";
import { fieldOf, isRecord } from "../corpus/json-values.mjs";
import { definitionFile } from "../corpus/layout.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";
import { shapeOf } from "./shape.mjs";

export const enumDeprecatedValuesCheck = { name: checkNames.enumDeprecatedValues, run };

const matchers = {
  text: (value) => typeof value === "string",
  integer: (value) => Number.isSafeInteger(value),
  number: (value) => typeof value === "number" && Number.isFinite(value),
  boolean: (value) => typeof value === "boolean",
};

function run(corpus) {
  const settings = corpus.config.enum.deprecated_values;
  return corpus.enums.flatMap((enumeration) => {
    const file = definitionFile(corpus.config, enumeration.folder);
    const document = corpus.json(file);
    if (!isRecord(document) || !Object.hasOwn(document, settings.key)) return [];
    const entries = document[settings.key];
    if (!Array.isArray(entries) || entries.length === 0) {
      return [diagnostic("enum_deprecated_values_malformed", file, { key: settings.key })];
    }
    const keys = corpus.config.enum.definition_keys;
    const values = fieldOf(document, keys.values);
    const context = {
      corpus,
      settings,
      file,
      type: fieldOf(document, keys.type),
      current: Array.isArray(values) ? values : [],
      valuesKey: keys.values,
      seen: new Map(),
    };
    return entries.flatMap((entry, position) => checkEntry(context, entry, position));
  });
}

function checkEntry(context, entry, position) {
  const { corpus, settings, file, type, current, valuesKey, seen } = context;
  const location = `${settings.key}[${position}]`;
  const shape = shapeOf(entry, settings.entry, location, settings, corpus.config.shape_types);
  if (shape.length > 0) return shape.map((message) => failure("enum_deprecated_value_shape", file, message));
  const keys = settings.entry_keys;
  const value = entry[keys.value];
  const reason = entry[keys.reason];
  const failures = [];
  const matcher = matchers[settings.value_types[type]];
  if (matcher === undefined || !matcher(value)) {
    failures.push(diagnostic("enum_deprecated_value_type", file, { location: `${location}.${keys.value}`, value: shown(value), type: shown(type) }));
  }
  if (current.includes(value)) {
    failures.push(diagnostic("enum_deprecated_value_current", file, { location: `${location}.${keys.value}`, value: shown(value), values: valuesKey }));
  }
  if (seen.has(value)) {
    failures.push(diagnostic("enum_deprecated_value_repeated", file, { location: `${location}.${keys.value}`, value: shown(value), first: `${settings.key}[${seen.get(value)}]` }));
  } else {
    seen.set(value, position);
  }
  if (reason.trim().length === 0) {
    failures.push(diagnostic("enum_deprecated_reason_blank", file, { location: `${location}.${keys.reason}` }));
  }
  const length = Array.from(reason).length;
  if (length > settings.reason_max_characters) {
    failures.push(diagnostic("enum_deprecated_reason_long", file, { location: `${location}.${keys.reason}`, length, maximum: settings.reason_max_characters }));
  }
  if (Object.hasOwn(entry, keys.replacement) && !current.includes(entry[keys.replacement])) {
    failures.push(diagnostic("enum_deprecated_replacement_unknown", file, { location: `${location}.${keys.replacement}`, value: shown(entry[keys.replacement]), values: valuesKey }));
  }
  return failures;
}
