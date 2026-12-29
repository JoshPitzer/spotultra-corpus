import path from "node:path";
import { fill } from "../shared/template.mjs";
import { loadPublishedFormat } from "./published-labels.mjs";
import { createHash } from "node:crypto";
import { fail, readJson, serialize } from "./files.mjs";
import { RULES } from "./rules.mjs";
import { CONFIG, MANIFEST_FILE, publishedRulesName } from "./settings.mjs";

const scalarChecks = new Map([
  ["text", (v) => typeof v === "string" && v.length > 0],
  ["boolean", (v) => typeof v === "boolean"],
  ["integer", Number.isInteger],
  ["scalar", (v) => ["string", "number", "boolean"].includes(typeof v)],
  ["json", () => true],
  ["null", (v) => v === null],
]);

function splitSpec(spec) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < spec.length; index += 1) {
    const character = spec[index];
    if (character === "[" || character === "{") depth += 1;
    else if (character === "]" || character === "}") depth -= 1;
    else if (character === "|" && depth === 0) {
      parts.push(spec.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(spec.slice(start));
  return parts;
}

export function loadManifest(file) {
  const manifest = file === MANIFEST_FILE ? loadPublishedFormat() : readJson(file);
  for (const key of CONFIG.input_format.manifest_keys) {
    if (manifest[key] === undefined) fail("manifest_invalid", { file, missing: key });
  }
  const unknown = Object.keys(manifest).filter((key) => !CONFIG.input_format.manifest_keys.includes(key));
  if (unknown.length) fail("manifest_invalid", { file, unknown });
  manifest.vocabularies.rules_name = [path.posix.basename(publishedRulesName(manifest))];
  manifest.regexes = Object.fromEntries(Object.entries(manifest.patterns).map(([name, source]) => [name, new RegExp(source, "u")]));
  const checkSpec = (spec, where) => {
    for (const part of splitSpec(spec)) {
      if (/^\[.*\]$/.test(part) || /^\{.*\}$/.test(part)) checkSpec(part.slice(1, -1), where);
      else if (part.startsWith("@")) { if (!Array.isArray(manifest.vocabularies[part.slice(1)])) fail("manifest_invalid", { where, vocabulary: part }); }
      else if (part.startsWith("~")) { if (!manifest.regexes[part.slice(1)]) fail("manifest_invalid", { where, pattern: part }); }
      else if (!scalarChecks.has(part) && !manifest.objects[part]) fail("manifest_invalid", { where, type: part });
    }
  };
  for (const [name, definition] of Object.entries(manifest.objects)) {
    if (definition.select !== undefined) {
      if (Object.keys(definition).length !== CONFIG.input_format.manifest_selection_keys.length || CONFIG.input_format.manifest_selection_keys.some((key) => !Object.hasOwn(definition, key))) fail("manifest_invalid", { where: name });
      for (const target of Object.values(definition.by)) checkSpec(target, name);
      continue;
    }
    if (Object.keys(definition).some((key) => !CONFIG.input_format.manifest_definition_keys.includes(key)) || typeof definition.keys !== "object") fail("manifest_invalid", { where: name });
    for (const [key, spec] of Object.entries(definition.keys)) checkSpec(spec, `${name}.${key}`);
    for (const key of definition.one_key_of ?? []) if (definition.keys[`${key}?`] === undefined) fail("manifest_invalid", { where: name, one_key_of: key });
  }
  for (const name of CONFIG.input_format.manifest_required_objects) if (!manifest.objects[name]) fail("manifest_invalid", { missing_object: name });
  return manifest;
}

export function shapeKeys(definition) {
  return new Map(Object.entries(definition.keys).map(([key, spec]) => [
    key.replace(/\?$/, ""), { spec, optional: key.endsWith("?") },
  ]));
}

export function acceptsKeys(definition, value) {
  const keys = shapeKeys(definition);
  return Object.keys(value).every((key) => keys.has(key)) &&
    [...keys].every(([key, { optional }]) => optional || Object.hasOwn(value, key));
}

function shapeErrors(manifest, spec, value, at) {
  const out = [];
  const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const visit = (current, v, where, sink) => {
    const alternatives = splitSpec(current);
    if (alternatives.length > 1) {
      const tried = alternatives.map((alternative) => {
        const errors = [];
        visit(alternative, v, where, errors);
        return errors;
      });
      if (tried.some((errors) => errors.length === 0)) return;
      sink.push(...tried.reduce((best, errors) => (errors.length < best.length ? errors : best)));
      return;
    }
    const invalid = () => sink.push({ code: "shape_value_invalid", at: where, expected: current, value: v });
    if (/^\[.*\]$/.test(current)) {
      if (!Array.isArray(v)) return invalid();
      v.forEach((item, index) => visit(current.slice(1, -1), item, `${where}[${index}]`, sink));
      return;
    }
    if (/^\{.*\}$/.test(current)) {
      if (!isObject(v)) return invalid();
      for (const [key, item] of Object.entries(v)) visit(current.slice(1, -1), item, `${where}.${key}`, sink);
      return;
    }
    if (current.startsWith("@")) {
      const vocabulary = current.slice(1);
      if (!manifest.vocabularies[vocabulary].includes(v)) sink.push({ code: "shape_vocabulary_unknown", at: where, vocabulary, value: v });
      return;
    }
    if (current.startsWith("~")) {
      if (typeof v !== "string" || !manifest.regexes[current.slice(1)].test(v)) invalid();
      return;
    }
    if (scalarChecks.has(current)) {
      if (!scalarChecks.get(current)(v)) invalid();
      return;
    }
    const definition = manifest.objects[current];
    if (definition.select !== undefined) {
      if (!isObject(v)) return invalid();
      const selector = v[definition.select];
      if (selector === undefined) return sink.push({ code: "shape_key_missing", at: where, key: definition.select });
      if (!Object.hasOwn(definition.by, selector)) return sink.push({ code: "shape_vocabulary_unknown", at: `${where}.${definition.select}`, vocabulary: definition.select, value: selector });
      visit(definition.by[selector], v, where, sink);
      return;
    }
    if (!isObject(v)) return invalid();
    const keys = shapeKeys(definition);
    for (const key of Object.keys(v)) if (!keys.has(key)) sink.push({ code: "shape_key_unknown", at: where, key });
    for (const [key, { spec: keySpec, optional }] of keys) {
      if (v[key] === undefined) { if (!optional) sink.push({ code: "shape_key_missing", at: where, key }); }
      else visit(keySpec, v[key], `${where}.${key}`, sink);
    }
    if (definition.one_key_of) {
      const present = definition.one_key_of.filter((key) => v[key] !== undefined);
      if (present.length !== 1) sink.push({ code: "shape_keys_not_exactly_one", at: where, keys: definition.one_key_of, present });
    }
  };
  visit(spec, value, at, out);
  return out;
}

export function checkShapes(manifest, documents, problem) {
  const rulesName = publishedRulesName(manifest);
  const rulesText = serialize(RULES);
  const digest = createHash("sha256").update(rulesText).digest("hex");
  if (digest !== manifest.rules_sha256) {
    problem(null, null, "rules_text_changed", {
      message: fill(CONFIG.messages.rules_text_changed, { rules: rulesName }),
      recorded: manifest.rules_sha256,
      now: digest,
    });
  }
  for (const { code, at, ...detail } of shapeErrors(manifest, "rules", JSON.parse(rulesText), rulesName)) {
    problem(null, null, code, { at, ...detail });
  }
  for (const [key, document] of documents) {
    const published = JSON.parse(serialize(document));
    for (const { code, at, ...detail } of shapeErrors(manifest, "document", published, "")) {
      const index = /^\.members\[(\d+)\]/.exec(at);
      problem(key, index ? published.members[Number(index[1])]?.member ?? null : null, code, { at: at.replace(/^\./, ""), ...detail });
    }
  }
}
