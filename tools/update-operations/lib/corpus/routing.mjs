import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { codeUnitCompare } from "../order.mjs";

function namedIds(entry) {
  if (entry.id !== undefined) return [entry.id];
  if (entry.options) return entry.options.map((option) => option.id);
  return entry.selector_options.map((option) => option.id);
}

function plainEntry(entry, id) {
  return { method: entry.method, path: entry.path, plane: entry.plane, id };
}

function withoutOperation(entry, id, selector) {
  if (entry.id !== undefined) return entry.id === id ? null : entry;
  if (entry.options) {
    const options = entry.options.filter((option) => option.id !== id);
    if (options.length === entry.options.length) return entry;
    return options.length === 1 ? plainEntry(entry, options[0].id) : { ...entry, options };
  }
  const selectorOptions = entry.selector_options.filter((option) => option.id !== id);
  if (selectorOptions.length === entry.selector_options.length) return entry;
  if (!selector && selectorOptions.length === 1) return plainEntry(entry, selectorOptions[0].id);
  return selectorOptions.length ? { ...entry, selector_options: selectorOptions } : null;
}

function rank(value, order) {
  const index = order.indexOf(value);
  return index < 0 ? order.length : index;
}

function byId(left, right) {
  return Number(left.id) - Number(right.id);
}

function selectorOption(id, conditions) {
  return { id, conditions: conditions ?? [] };
}

function flagEntry(base, options, flag, flagValueOrder) {
  return { ...base, flag, options: options.map((option) => ({ value: option.flags[flag] ?? null, id: option.id })).sort((a, b) => rank(a.value, flagValueOrder) - rank(b.value, flagValueOrder)) };
}

function sharedEntry(base, ids, route, { flagsOf, flagNames, flagValueOrder, conditionsOf }) {
  const options = ids.map((id) => ({ id, flags: id === route.id ? route.flags : flagsOf(id) }));
  const flag = flagNames.find((name) => options.some((option) => option.flags[name] !== undefined));
  if (flag) return flagEntry(base, options, flag, flagValueOrder);
  return { ...base, selector_options: ids.map((id) => selectorOption(id, id === route.id ? route.conditions : conditionsOf(id))).sort(byId) };
}

export function placeRoute(routing, route, settings) {
  const { selector } = settings;
  const entries = routing.entries.map((entry) => (namedIds(entry).includes(route.id) && entry.plane === route.plane ? withoutOperation(entry, route.id, selector) : entry)).filter(Boolean);
  const at = entries.findIndex((entry) => entry.method === route.method && entry.path === route.path && entry.plane === route.plane);
  const base = { method: route.method, path: route.path, plane: route.plane };
  if (at < 0) {
    entries.push(selector ? { ...base, selector_options: [selectorOption(route.id, route.conditions)] } : { ...base, id: route.id });
  } else if (selector || entries[at].selector_options) {
    entries[at] = { ...entries[at], selector_options: [...entries[at].selector_options, selectorOption(route.id, route.conditions)].sort(byId) };
  } else {
    entries[at] = sharedEntry(base, [...namedIds(entries[at]), route.id], route, settings);
  }
  entries.sort((left, right) => codeUnitCompare(left.method, right.method) || codeUnitCompare(left.path, right.path));
  return { ...routing, entries };
}

function toldApart(left, right, operator) {
  const fixed = (option) => option.conditions.filter((condition) => condition.operator === operator);
  return fixed(left).some((condition) => fixed(right).some((other) => other.location === condition.location && other.name === condition.name && other.value !== condition.value));
}

export function ambiguousRoutes(routing, { before, selectorPlane, operator }) {
  const known = new Set(before.entries.map((entry) => JSON.stringify(entry)));
  const found = [];
  for (const entry of routing.entries) {
    if (!entry.selector_options || entry.plane === selectorPlane || known.has(JSON.stringify(entry))) continue;
    entry.selector_options.forEach((left, index) => {
      for (const right of entry.selector_options.slice(index + 1)) if (!toldApart(left, right, operator)) found.push({ entry, ids: [left.id, right.id] });
    });
  }
  return found;
}

export function assertRoutesTellApart(routing, { before, selectorPlane, operator, flagNames, annotation }) {
  const found = ambiguousRoutes(routing, { before, selectorPlane, operator });
  if (!found.length) return;
  throw new Error(found.map(({ entry, ids }) => fill(diagnostics.ambiguousRoute, { plane: entry.plane, method: entry.method, path: entry.path, options: ids.join(" and "), flags: flagNames.join(" or "), annotation })).join("; "));
}
