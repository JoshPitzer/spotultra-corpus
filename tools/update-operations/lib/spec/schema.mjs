import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";

export function refName(schema) {
  return typeof schema?.$ref === "string" ? schema.$ref.split("/").pop() : null;
}

function definitionOf(definitions, schema) {
  const name = refName(schema);
  if (!Object.hasOwn(definitions ?? {}, name)) throw new Error(fill(diagnostics.missingDefinition, { reference: schema.$ref }));
  return definitions[name];
}

export function deref(definitions, schema) {
  let current = schema ?? {};
  const seen = new Set();
  while (current.$ref && !seen.has(current.$ref)) {
    seen.add(current.$ref);
    current = definitionOf(definitions, current);
  }
  return current;
}

export function schemaChain(definitions, schema, seen = new Set()) {
  const name = refName(schema);
  if (name && seen.has(name)) return [];
  if (name) seen.add(name);
  const resolved = deref(definitions, schema);
  return [resolved, ...(resolved.allOf ?? []).flatMap((part) => schemaChain(definitions, part, seen))];
}

export function propertiesOf(definitions, schema) {
  const properties = [];
  const names = new Set();
  for (const part of schemaChain(definitions, schema)) {
    for (const [name, property] of Object.entries(part.properties ?? {})) {
      if (names.has(name)) continue;
      names.add(name);
      properties.push([name, property]);
    }
  }
  return properties;
}

export function requiredOf(definitions, schema) {
  return new Set(schemaChain(definitions, schema).flatMap((part) => part.required ?? []));
}

export function schemaType(definitions, schema) {
  const chain = schemaChain(definitions, schema);
  const typed = chain.find((part) => part.type);
  if (typed) return typed.type;
  if (chain.some((part) => part.properties || part.additionalProperties)) return "object";
  return null;
}

export function enumOf(definitions, schema, swagger) {
  let current = schema ?? {};
  let definition = null;
  const seen = new Set();
  while (current.$ref && !seen.has(current.$ref)) {
    seen.add(current.$ref);
    definition = refName(current);
    current = definitionOf(definitions, current);
  }
  if (!Array.isArray(current.enum)) return null;
  return { values: current.enum, closed: current[swagger.enumExtension]?.[swagger.modelAsString] !== true, definition };
}

export function discriminatorOf(definitions, schema, discriminatorValue) {
  const chain = schemaChain(definitions, schema);
  const base = chain.find((part) => part.discriminator);
  if (!base) return null;
  const baseName = Object.entries(definitions).find(([, value]) => value === base)?.[0];
  const all = Object.entries(definitions)
    .filter(([, value]) => (value.allOf ?? []).some((part) => refName(part) === baseName) && value[discriminatorValue] !== undefined)
    .map(([name, value]) => ({ name, value: value[discriminatorValue], schema: { $ref: `#/definitions/${name}` } }));
  const selected = all.filter((subtype) => chain.includes(definitions[subtype.name]));
  return { property: base.discriminator, baseName, subtypes: selected.length ? selected : all, restricted: selected.length > 0 && selected.length < all.length };
}
