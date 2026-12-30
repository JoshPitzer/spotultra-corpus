import { isRecord } from "./json-values.mjs";

export function schemaReader(definitions, referenceKey, pattern, tagKey, valueKey) {
  const nameOf = (schema) => (typeof schema?.[referenceKey] === "string" ? pattern.exec(schema[referenceKey])?.[1] ?? null : null);
  const named = (name) => (name !== null && isRecord(definitions) && Object.hasOwn(definitions, name) ? definitions[name] : undefined);
  const resolved = (schema) => {
    let current = schema ?? {};
    const seen = new Set();
    while (nameOf(current) !== null && !seen.has(nameOf(current)) && named(nameOf(current)) !== undefined) {
      seen.add(nameOf(current));
      current = named(nameOf(current));
    }
    return current;
  };
  const parts = (schema, seen = new Set()) => {
    const name = nameOf(schema);
    if (name !== null && seen.has(name)) return [];
    if (name !== null) seen.add(name);
    const part = resolved(schema);
    return [part, ...(Array.isArray(part.allOf) ? part.allOf : []).flatMap((entry) => parts(entry, seen))];
  };
  const properties = (schema) => {
    const found = new Map();
    for (const part of parts(schema)) for (const [name, property] of Object.entries(isRecord(part.properties) ? part.properties : {})) if (!found.has(name)) found.set(name, property);
    return found;
  };
  const required = (schema) => new Set(parts(schema).flatMap((part) => (Array.isArray(part.required) ? part.required : [])));
  const typeOf = (schema) => {
    const chain = parts(schema);
    const typed = chain.find((part) => typeof part.type === "string");
    if (typed !== undefined) return typed.type;
    return chain.some((part) => isRecord(part.properties) || part.additionalProperties !== undefined) ? "object" : null;
  };
  const firstItems = (schema) => parts(schema).find((part) => part.items !== undefined)?.items ?? {};
  const isRecordSchema = (schema) => typeOf(schema) === "object" && properties(schema).size > 0;
  const switchOf = (schema) => {
    const chain = parts(schema);
    const base = chain.find((part) => typeof part[tagKey] === "string");
    if (base === undefined) return null;
    const baseName = Object.entries(definitions).find(([, value]) => value === base)?.[0];
    const all = Object.entries(definitions)
      .filter(([, value]) => Array.isArray(value.allOf) && value.allOf.some((part) => nameOf(part) === baseName) && value[valueKey] !== undefined)
      .map(([name, value]) => ({ name, value: value[valueKey], schema: value }));
    const selected = all.filter((subtype) => chain.includes(subtype.schema));
    return { tag: base[tagKey], base, all, domain: selected.length > 0 ? selected : all, concrete: selected.length > 0 && selected.length < all.length };
  };
  return { nameOf, properties, required, typeOf, firstItems, isRecordSchema, switchOf };
}
