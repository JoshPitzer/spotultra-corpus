import { CONFIG } from "./settings.mjs";

const formatPatterns = new Map(Object.entries(CONFIG.value_formats).map(([format, pattern]) => [format, new RegExp(pattern, "u")]));

const JSON_TYPES = {
  string: (value) => typeof value === "string",
  integer: (value) => Number.isSafeInteger(value),
  number: (value) => typeof value === "number" && Number.isFinite(value),
  boolean: (value) => typeof value === "boolean",
  object: (value) => value !== null && typeof value === "object" && !Array.isArray(value),
};

function fitsText(descriptor, value) {
  const length = [...value].length;
  return (descriptor.min_length === undefined || length >= descriptor.min_length)
    && (descriptor.max_length === undefined || length <= descriptor.max_length)
    && (descriptor.pattern === undefined || new RegExp(descriptor.pattern, "u").test(value))
    && (formatPatterns.get(descriptor.format)?.test(value) ?? true);
}

export function fitsContract(corpus, descriptor, value) {
  if (descriptor.type === "array") return Array.isArray(value) && value.every((element) => fitsContract(corpus, descriptor.items ?? {}, element));
  if (!Object.hasOwn(JSON_TYPES, descriptor.type) || !JSON_TYPES[descriptor.type](value)) return false;
  if (descriptor.enum_ref !== undefined && !(corpus.enumKnownValues.get(descriptor.enum_ref) ?? []).includes(value)) return false;
  if (descriptor.fixed_value !== undefined && descriptor.fixed_value !== value) return false;
  if (typeof value === "string" && !fitsText(descriptor, value)) return false;
  return (descriptor.minimum === undefined || value >= descriptor.minimum) && (descriptor.maximum === undefined || value <= descriptor.maximum);
}
