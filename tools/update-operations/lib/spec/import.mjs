import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import path from "node:path";
import { fixQueryValues } from "./fixed-values.mjs";

function definitionPrefix(file, rules) {
  const stem = path.basename(file, ".json");
  return rules.definitionFiles.includes(stem) ? path.basename(path.dirname(file)) : stem;
}

function pointerSegments(pointer) {
  return pointer.split("/").filter(Boolean).map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~"));
}

function rewrite(node, file, state) {
  if (Array.isArray(node)) return node.map((entry) => rewrite(entry, file, state));
  if (!node || typeof node !== "object") return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (state.rules.droppedKeys.includes(key)) continue;
    if (key === "$ref" && typeof value === "string") {
      out.$ref = localReference(value, file, state);
      continue;
    }
    out[key] = rewrite(value, file, state);
  }
  return out;
}

function localReference(reference, file, state) {
  const [target, pointer = ""] = reference.split("#");
  const targetFile = target ? path.resolve(path.dirname(file), target) : file;
  const segments = pointerSegments(pointer);
  if (segments[0] !== "definitions" || segments.length !== 2) throw new Error(fill(diagnostics.unsupportedReference, { reference, file }));
  const name = `${definitionPrefix(targetFile, state.rules)}.${segments[1]}`;
  if (!state.definitions.has(name)) {
    state.definitions.set(name, null);
    const source = state.resolver.load(targetFile).definitions?.[segments[1]];
    if (!source) throw new Error(fill(diagnostics.missingReference, { reference, file }));
    state.definitions.set(name, rewrite(source, targetFile, state));
    if (source.discriminator) importSubtypes(segments[1], targetFile, state);
  }
  return `#/definitions/${name}`;
}

function importSubtypes(baseName, file, state) {
  const definitions = state.resolver.load(file).definitions ?? {};
  for (const [name, schema] of Object.entries(definitions)) {
    const extendsBase = (schema.allOf ?? []).some((part) => part.$ref === `#/definitions/${baseName}`);
    if (extendsBase && schema[state.rules.swagger.discriminatorValue] !== undefined) localReference(`#/definitions/${name}`, file, state);
  }
}

export function importOperation({ resolver, entry, rules }) {
  const state = { resolver, rules, definitions: new Map() };
  const shared = (entry.sharedParameters ?? []).filter((parameter) => !(entry.operation.parameters ?? []).some((own) => own.name === parameter.name && own.in === parameter.in));
  const operation = fixQueryValues(rewrite(shared.length ? { ...entry.operation, parameters: [...shared, ...(entry.operation.parameters ?? [])] } : entry.operation, entry.file, state), entry.pathKey, rules);
  return { method: entry.method.toLowerCase(), pathKey: entry.pathKey, operation, definitions: state.definitions };
}
