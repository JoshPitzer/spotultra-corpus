import { readdirSync } from "node:fs";
import path from "node:path";
import { readJson } from "../files.mjs";
import { codeUnitCompare } from "../order.mjs";
import { fill } from "../template.mjs";
import { splitCamel } from "../words.mjs";

function sortValues(values) {
  return [...values].sort((left, right) => (typeof left === "number" && typeof right === "number" ? left - right : codeUnitCompare(String(left), String(right))));
}

function isSorted(values) {
  return JSON.stringify(sortValues(values)) === JSON.stringify(values);
}

function words(name) {
  const leaf = name.replace(/\[\]/g, "").split(".").pop();
  return splitCamel(leaf)
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

export function learnDefinitions(store, pairs) {
  const counts = new Map();
  for (const { definition, id } of pairs.filter((pair) => store.enums.has(pair.id))) {
    const tally = counts.get(definition) ?? new Map();
    tally.set(id, (tally.get(id) ?? 0) + 1);
    counts.set(definition, tally);
  }
  store.byDefinition = new Map(
    [...counts].map(([definition, tally]) => [definition, [...tally].sort((left, right) => right[1] - left[1] || left[0] - right[0])[0][0]]),
  );
}

export function loadEnums(root, config) {
  const directory = path.join(root, config.corpus.enumDirectory);
  const enums = new Map();
  const files = config.corpus.enumFiles;
  const numeric = new RegExp(config.corpus.numericName);
  for (const name of readdirSync(directory).filter((entry) => numeric.test(entry))) {
    enums.set(Number(name), { definition: readJson(path.join(directory, name, files.definition)), mapping: readJson(path.join(directory, name, files.mapping)), changed: false });
  }
  return { directory, files, enums, register: path.join(root, config.corpus.enumRegister), config: config.enums };
}

function sameValues(left, right) {
  return JSON.stringify(sortValues(left)) === JSON.stringify(sortValues(right));
}

export function knownValues(definition) {
  return [...definition.values, ...(definition.deprecated_values ?? []).map((entry) => entry.value)];
}

export function resolveEnum(store, placeholder, memberName, hint) {
  const fits = (entry) => entry.definition.type === placeholder.type && entry.definition.closed === placeholder.closed;
  const restricted = placeholder.restricted === true && hint !== undefined && !sameValues(knownValues(store.enums.get(hint).definition), placeholder.values);
  if (hint !== undefined && !restricted) return fits(store.enums.get(hint)) ? extend(store.enums.get(hint), hint, placeholder.values, store.config.outcomes) : { id: hint, action: store.config.outcomes.matched };
  const exact = [...store.enums.entries()].find(([, entry]) => fits(entry) && sameValues(knownValues(entry.definition), placeholder.values) && (entry.mapping.usage.length || entry.allocated));
  if (exact) return { id: exact[0], action: store.config.outcomes.matched };
  if (placeholder.definition && store.byDefinition?.has(placeholder.definition)) {
    const id = store.byDefinition.get(placeholder.definition);
    const entry = store.enums.get(id);
    if (fits(entry)) return extend(entry, id, placeholder.values, store.config.outcomes);
  }
  const id = Math.max(0, ...store.enums.keys()) + 1;
  store.enums.set(id, {
    definition: { ...store.config.headers.definition, id, name: fill(store.config.nameTemplate, { leaf: words(memberName), id }), type: placeholder.type, closed: placeholder.closed, values: sortValues(placeholder.values) },
    mapping: { ...store.config.headers.mapping, id, usage: [] },
    changed: true,
    allocated: true,
  });
  return { id, action: store.config.outcomes.allocated };
}

function extend(entry, id, values, outcomes) {
  const known = knownValues(entry.definition);
  const missing = values.filter((value) => !known.includes(value));
  if (!missing.length) return { id, action: outcomes.matched };
  const merged = [...entry.definition.values, ...missing];
  entry.definition = { ...entry.definition, values: isSorted(entry.definition.values) ? sortValues(merged) : merged };
  entry.changed = true;
  return { id, action: outcomes.extended, added: missing };
}
