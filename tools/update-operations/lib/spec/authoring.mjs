import { codeUnitCompare } from "../order.mjs";
import { annotationsOf, pointerText, reapply } from "./annotations.mjs";
import { fixQueryValues } from "./fixed-values.mjs";
import { reachableDefinitions } from "./references.mjs";
import { mergeDocuments } from "../merge.mjs";

export function findOperation(document, plane, id, keys) {
  for (const [pathKey, item] of Object.entries(document.paths)) {
    for (const [method, operation] of Object.entries(item)) {
      if (operation?.[keys.id] === id && operation[keys.plane] === plane) return { pathKey, method, operation };
    }
  }
  return null;
}

export function operationsIn(document, keys) {
  return Object.values(document.paths).flatMap((item) => Object.values(item).filter((operation) => operation?.[keys.id] !== undefined).map((operation) => ({ plane: operation[keys.plane], id: operation[keys.id] })));
}

function annotationRules(rules) {
  return { prefix: rules.annotationPrefix, keys: rules.elementKeys };
}

function nestedAnnotations(operation, rules) {
  const top = new Set(Object.values(rules.operationKeys));
  return annotationsOf(operation, annotationRules(rules)).filter((annotation) => annotation.pointer.length || !top.has(annotation.key));
}

function located(lost, at) {
  return lost.map((annotation) => ({ at, pointer: pointerText(annotation.pointer), key: annotation.key, value: annotation.value }));
}

function replacePath(paths, current, pathKey, method, operation) {
  const entries = Object.entries(paths).map(([key, item]) => [key, { ...item }]);
  const at = (key) => entries.findIndex(([candidate]) => candidate === key);
  const old = current ? at(current.pathKey) : -1;
  if (old >= 0 && !(current.pathKey === pathKey && current.method === method)) delete entries[old][1][current.method];
  if (at(pathKey) >= 0) entries[at(pathKey)][1][method] = operation;
  else if (old >= 0) entries.splice(old, 0, [pathKey, { [method]: operation }]);
  else entries.push([pathKey, { [method]: operation }]);
  return Object.fromEntries(entries.filter(([, item]) => Object.keys(item).length));
}

function transferred(current, imported, rules) {
  const carried = current ? nestedAnnotations(current.operation, rules) : [];
  const operation = structuredClone(imported.operation);
  const lost = reapply(operation, carried.filter((annotation) => annotation.pointer.length));
  for (const annotation of carried.filter((entry) => !entry.pointer.length)) operation[annotation.key] = annotation.value;
  return { operation, lost: located(lost, "operation") };
}

function withAnnotationsOf(prior, schema, name, rules) {
  const next = structuredClone(schema);
  return { next, lost: located(reapply(next, annotationsOf(prior, annotationRules(rules))), `definitions.${name}`) };
}

function mergedDefinitions(before, imported, base, outcome, rules) {
  const definitions = { ...before };
  const changed = [];
  const lost = [];
  for (const [name, schema] of imported.definitions) {
    const prior = definitions[name];
    let next;
    if (base?.definitions.has(name) && prior !== undefined) next = mergeDocuments(prior, base.definitions.get(name), schema, `definitions.${name}`, outcome, rules);
    else if (prior === undefined) next = structuredClone(schema);
    else {
      const carried = withAnnotationsOf(prior, schema, name, rules);
      next = carried.next;
      lost.push(...carried.lost);
    }
    if (prior !== undefined && JSON.stringify(prior) !== JSON.stringify(next)) changed.push(name);
    definitions[name] = next;
  }
  return { definitions, changed, lost };
}

export function placeOperation(document, { current, imported, base, identity, basePath, rules }) {
  const outcome = { conflicts: [], notes: [] };
  const keys = rules.operationKeys;
  const { operation, lost } = base && current
    ? { operation: structuredClone(mergeDocuments(current.operation, base.operation, imported.operation, "operation", outcome, rules)), lost: [] }
    : transferred(current, imported, rules);
  const values = { ...identity, [keys.basePath]: basePath, [keys.fullPath]: imported.pathKey };
  for (const key of Object.values(keys)) operation[key] = values[key];
  fixQueryValues(operation, imported.pathKey, rules);
  const merged = mergedDefinitions(document.definitions ?? {}, imported, base, outcome, rules);
  const paths = replacePath(document.paths, current, imported.pathKey, imported.method, operation);
  const next = { ...document, paths };
  if (Object.keys(merged.definitions).length || document.definitions) next.definitions = merged.definitions;
  return { document: next, lost: [...lost, ...merged.lost], conflicts: outcome.conflicts, notes: outcome.notes, changedDefinitions: merged.changed.sort(codeUnitCompare) };
}

function reachedIn(document) {
  return reachableDefinitions(Object.values(document.paths).flatMap((item) => Object.values(item)), document.definitions ?? {});
}

export function pruneDefinitions(original, document) {
  if (!document.definitions) return document;
  const before = reachedIn(original);
  const after = reachedIn(document);
  const definitions = Object.fromEntries(Object.entries(document.definitions).filter(([name]) => after.has(name) || !before.has(name) || !(name in (original.definitions ?? {}))));
  return { ...document, definitions };
}
