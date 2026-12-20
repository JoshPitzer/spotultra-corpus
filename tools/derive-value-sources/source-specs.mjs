import { fill } from "../shared/template.mjs";
import { existsSync } from "node:fs";
import path from "node:path";
import { leafPaths } from "./contract.mjs";
import { fail, readJson } from "./files.mjs";
import { ARRAY, CONFIG, DOT, LAYOUT, NEVER_RETURNED, PARAMETERS, PARAMETER_LOCATIONS, PLANE_DIRECTORY, RESPONSE, SPEC_PREFIX, SUCCESS_STATUS, SWAGGER } from "./settings.mjs";

const rootRecords = CONFIG.addresses.root_records.map((template) => fill(template, { array: ARRAY, root: CONFIG.addresses.root_member }));
const quotedMember = new RegExp(CONFIG.prose.quoted_member, "g");

export const valueSetKey = (values) => JSON.stringify(values.map(String).sort());

function describedEnums(node, described) {
  if (Array.isArray(node)) { for (const entry of node) describedEnums(entry, described); return; }
  if (node === null || typeof node !== "object") return;
  const stated = node[SWAGGER.enumExtension]?.[SWAGGER.enumValues];
  if (Array.isArray(node.enum) && Array.isArray(stated)) {
    const key = valueSetKey(node.enum);
    const texts = described.get(key) ?? new Map();
    for (const entry of stated) {
      if (typeof entry?.description !== "string" || !entry.description.trim()) continue;
      const value = String(entry.value);
      texts.set(value, (texts.get(value) ?? new Set()).add(entry.description.trim()));
    }
    described.set(key, texts);
  }
  for (const entry of Object.values(node)) describedEnums(entry, described);
}

const NAME_SEPARATORS = new RegExp(CONFIG.value_names.separators_pattern, "g");
export const compactText = (text) => String(text).toLowerCase().replace(NAME_SEPARATORS, "");

export function describedName(value, texts) {
  if (texts === undefined || texts.size !== 1) return undefined;
  const { leading_articles: articles, closing, max_words: most } = CONFIG.value_names;
  let words = [...texts][0].split(/\s+/);
  if (words.length > 1 && articles.includes(words[0].toLowerCase())) words = words.slice(1);
  let name = words.join(" ");
  while (closing.includes(name.at(-1))) name = name.slice(0, -1);
  if (!name || words.length > most || compactText(name).includes(compactText(value))) return undefined;
  return name;
}

export function authoringFile(authoring, specPath) {
  const relative = typeof specPath === "string" && specPath.startsWith(SPEC_PREFIX) ? specPath.slice(SPEC_PREFIX.length) : undefined;
  if (!relative || !relative.endsWith(".json") || relative.split("/").some((part) => part === ".." || part === "." || part === "")) return undefined;
  return path.join(authoring, relative);
}

export function loadSourceSpecs(authoring, corpus) {
  const byOperation = new Map();
  const described = new Map();
  corpus.describedValues = described;
  if (!existsSync(authoring)) fail("source_specs_missing", authoring);
  const files = new Map();
  const operationsIn = (file) => {
    if (!files.has(file)) {
      const spec = readJson(file);
      describedEnums(spec, described);
      const found = new Map();
      for (const operations of Object.values(spec[SWAGGER.pathSections[0]] ?? {})) {
        for (const operation of Object.values(operations ?? {})) {
          if (!operation || typeof operation !== "object") continue;
          const id = operation[LAYOUT.annotations.id];
          const plane = PLANE_DIRECTORY[operation[LAYOUT.annotations.plane]];
          if (id !== undefined && plane) found.set(`${plane}/${id}`, { definitions: spec.definitions ?? {}, parameters: spec.parameters ?? {}, operation });
        }
      }
      files.set(file, found);
    }
    return files.get(file);
  };
  const problems = [];
  for (const [key, specPath] of corpus.specPaths) {
    const file = authoringFile(authoring, specPath);
    if (!file) {
      problems.push({ operation: key, spec: specPath ?? null, problem: "spec_path_invalid" });
      continue;
    }
    if (!existsSync(file)) {
      problems.push({ operation: key, spec: specPath, problem: "spec_file_missing" });
      continue;
    }
    const entry = operationsIn(file).get(key);
    if (!entry) {
      problems.push({ operation: key, spec: specPath, problem: "spec_operation_missing" });
      continue;
    }
    byOperation.set(key, entry);
  }
  if (problems.length) fail("source_specs_incomplete", problems);
  return byOperation;
}

const deref = (definitions, schema) => {
  let current = schema;
  for (let guard = 0; current?.$ref && guard < CONFIG.traversal.reference_hops; guard += 1) current = definitions[current.$ref.split("/").pop()];
  return current ?? {};
};

function propertiesOf(definitions, schema, seen = new Set()) {
  const resolved = deref(definitions, schema);
  const properties = { ...(resolved.properties ?? {}) };
  for (const part of resolved.allOf ?? []) {
    const name = part.$ref?.split("/").pop();
    if (name && seen.has(name)) continue;
    if (name) seen.add(name);
    Object.assign(properties, propertiesOf(definitions, part, seen));
  }
  return properties;
}

function subtypesOf(definitions, schema) {
  const name = schema?.$ref?.split("/").pop();
  if (!name) return [];
  return Object.entries(definitions)
    .filter(([, d]) => (d.allOf ?? []).some((part) => part.$ref?.split("/").pop() === name))
    .map(([n]) => ({ $ref: `#/definitions/${n}` }));
}

const parameterOf = (spec, parameter) => (parameter?.$ref ? spec.parameters?.[parameter.$ref.split("/").pop()] : parameter);

export const describeInput = (spec, input) => locateInput(spec, input)?.description;

export function locateInput(spec, input) {
  if (!spec) return undefined;
  const parameters = (spec.operation.parameters ?? []).map((parameter) => parameterOf(spec, parameter)).filter(Boolean);
  if (input.section !== "body") {
    const where = PARAMETER_LOCATIONS.get(input.section);
    const parameter = parameters.find((p) => p.in === where && p.name === input.name);
    return parameter && statedAt(spec, parameter, parameter, parameter.description);
  }
  const body = parameters.find((p) => p.in === "body");
  if (!body) return undefined;
  if (input.name === CONFIG.addresses.root_member) return statedAt(spec, body.schema, deref(spec.definitions, body.schema), body.description);
  return locateAt(spec, body.schema, input.name);
}

function statedAt(spec, node, resolved, description) {
  const holder = [node, resolved].find((schema) => schema !== undefined && Object.hasOwn(schema, "default"));
  const items = resolved?.type === "array" ? deref(spec.definitions, resolved.items) : undefined;
  const listed = [node, resolved, items].find((schema) => Array.isArray(schema?.[SWAGGER.enumExtension]?.[SWAGGER.enumValues]));
  const values = (listed?.[SWAGGER.enumExtension][SWAGGER.enumValues] ?? [])
    .filter((entry) => typeof entry?.description === "string" && entry.description.trim())
    .map((entry) => ({ value: entry.value, description: entry.description }));
  return { description, ...(holder ? { default: holder.default } : {}), ...(values.length ? { values } : {}) };
}

function locateAt(spec, schema, name) {
  const parts = name.split(DOT);
  const visit = (schemas, index) => {
    let key = parts[index];
    let arrays = 0;
    while (key.endsWith(ARRAY)) {
      key = key.slice(0, -ARRAY.length);
      arrays++;
    }
    const properties = index === 0 && arrays && key === CONFIG.addresses.root_member ? [schema]
      : [...schemas, ...schemas.flatMap((x) => subtypesOf(spec.definitions, x))].map((candidate) => propertiesOf(spec.definitions, candidate)[key]).filter(Boolean);
    for (const property of properties) {
      let next = property;
      for (let i = 0; i < arrays; i++) next = deref(spec.definitions, next).items;
      if (index < parts.length - 1) {
        const found = visit([next], index + 1);
        if (found) return found;
        continue;
      }
      const resolved = deref(spec.definitions, next);
      let description = next?.description ?? resolved.description;
      const items = resolved.type === "array" ? deref(spec.definitions, resolved.items) : undefined;
      if (items?.description && items.type !== "object") description = [description, items.description].filter(Boolean).join(" ");
      return statedAt(spec, next, resolved, description);
    }
    return undefined;
  };
  return visit([schema], 0);
}

export function describeRecordMember(spec, records, name) {
  if (!spec) return undefined;
  const responses = spec.operation.responses ?? {};
  const code = Object.keys(responses).filter((key) => SUCCESS_STATUS.test(key)).sort()[0];
  const schema = code === undefined ? undefined : responses[code]?.schema;
  if (!schema) return undefined;
  const at = records.records.slice(RESPONSE.length);
  if (rootRecords.includes(at)) return locateAt(spec, deref(spec.definitions, schema).items, name)?.description;
  return locateAt(spec, schema, `${at}${DOT}${name}`)?.description;
}

export function unreturnedArrays(spec, records) {
  const out = [];
  for (const entry of leafPaths(records.members)) {
    if (entry.member.type !== "array") continue;
    const text = describeRecordMember(spec, records, entry.name) ?? "";
    if (NEVER_RETURNED.some((pattern) => pattern.test(text))) out.push(`${entry.name}${ARRAY}`);
  }
  return out;
}

const SUPPORTS = new RegExp(CONFIG.prose.supported_members);

export function onRequestMembers(corpus, contract, records, spec) {
  const tops = new Map(records.members.map((m) => [m.name.split(DOT)[0].toLowerCase(), m.name.split(DOT)[0]]));
  const out = new Set();
  for (const input of contract[PARAMETERS.query]?.members ?? []) {
    if (input.required) continue;
    const ref = input.enum_ref ?? input.items?.enum_ref;
    const named = ref !== undefined
      ? corpus.enumKnownValues.get(ref) ?? []
      : [...(SUPPORTS.exec(describeInput(spec, { section: PARAMETERS.query, name: input.name }) ?? "")?.[1] ?? "").matchAll(quotedMember)].map((m) => m[1]);
    for (const value of named) if (tops.has(String(value).toLowerCase())) out.add(String(value).toLowerCase());
  }
  return out;
}
