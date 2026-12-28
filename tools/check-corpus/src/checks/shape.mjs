import { say } from "../diagnostics.mjs";
import { isRecord } from "../corpus/json-values.mjs";

export const at = (location, key) => (location === "" ? key : `${location}.${key}`);

const isScalar = (value) => typeof value === "string" || typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value));

function listOf(value, type, location, settings, types) {
  if (!Array.isArray(value)) return [say("not_list", { location })];
  return value.flatMap((item, position) => typeOf(item, type, `${location}[${position}]`, settings, types));
}

function distinctOf(value, type, location, settings, types) {
  if (!Array.isArray(value)) return [say("not_list", { location })];
  const keys = value.map((item) => JSON.stringify(item));
  return [
    ...(value.length === 0 ? [say("empty", { location })] : []),
    ...listOf(value, type, location, settings, types),
    ...keys.flatMap((key, position) => (keys.indexOf(key) < position ? [say("list_duplicate", { location, position, first: keys.indexOf(key) })] : [])),
  ];
}

export function typeOf(value, type, location, settings, types) {
  const split = type.indexOf(types.separator);
  const head = split < 0 ? type : type.slice(0, split);
  const rest = split < 0 ? undefined : type.slice(split + types.separator.length);
  if (head === types.text || head === types.operation) return typeof value === "string" ? [] : [say("not_text", { location })];
  if (head === types.boolean) return typeof value === "boolean" ? [] : [say("not_boolean", { location })];
  if (head === types.integer) return Number.isSafeInteger(value) ? [] : [say("not_integer", { location })];
  if (head === types.scalar) return isScalar(value) ? [] : [say("not_scalar", { location })];
  if (head === types.constant) return JSON.stringify(value) === rest ? [] : [say("not_constant", { location, expected: rest })];
  if (head === types.pattern) return typeof value === "string" && new RegExp(settings.patterns[rest], "u").test(value) ? [] : [say("invalid_form", { location, form: rest })];
  if (head === types.list) return listOf(value, rest, location, settings, types);
  if (head === types.distinct) return distinctOf(value, rest, location, settings, types);
  return shapeOf(value, head, location, settings, types);
}

export function shapeOf(value, name, location, settings, types) {
  const shape = settings.shapes[name];
  const where = location === "" ? say("document_label") : location;
  if (!isRecord(value)) return [say("not_object", { where })];
  const required = shape.required ?? {};
  const optional = shape.optional ?? {};
  const known = { ...required, ...optional };
  const exclusive = shape.exactly_one_of;
  return [
    ...Object.keys(value).filter((key) => !Object.hasOwn(known, key)).map((key) => say("unknown_key", { where, key })),
    ...Object.keys(required).filter((key) => !Object.hasOwn(value, key)).map((key) => say("missing_key", { where, key })),
    ...Object.entries(known)
      .filter(([key]) => Object.hasOwn(value, key))
      .flatMap(([key, type]) => typeOf(value[key], type, at(location, key), settings, types)),
    ...(exclusive === undefined || exclusive.filter((key) => Object.hasOwn(value, key)).length === 1 ? [] : [say("not_exactly_one", { where, keys: JSON.stringify(exclusive) })]),
  ];
}
