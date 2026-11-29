import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { codeUnitCompare } from "../order.mjs";

function namedIds(entry) {
  if (entry.id !== undefined) return [entry.id];
  if (entry.options) return entry.options.map((option) => option.id);
  return entry.selector_options.map((option) => option.id);
}

function withoutOperation(entry, id) {
  if (entry.id !== undefined) return entry.id === id ? null : entry;
  if (entry.options) {
    const options = entry.options.filter((option) => option.id !== id);
    if (options.length === entry.options.length) return entry;
    return options.length === 1 ? { method: entry.method, path: entry.path, plane: entry.plane, id: options[0].id } : { ...entry, options };
  }
  const selectorOptions = entry.selector_options.filter((option) => option.id !== id);
  if (selectorOptions.length === entry.selector_options.length) return entry;
  return selectorOptions.length ? { ...entry, selector_options: selectorOptions } : null;
}

function rank(value, order) {
  const index = order.indexOf(value);
  return index < 0 ? order.length : index;
}

function flagEntry(base, options, flagNames, flagValueOrder) {
  const flag = flagNames.find((name) => options.some((option) => option.flags[name] !== undefined));
  if (!flag) throw new Error(fill(diagnostics.ambiguousRoute, { method: base.method, path: base.path, options: options.map((option) => option.id).join(" and "), flags: flagNames.join(" or ") }));
  return { ...base, flag, options: options.map((option) => ({ value: option.flags[flag] ?? null, id: option.id })).sort((a, b) => rank(a.value, flagValueOrder) - rank(b.value, flagValueOrder)) };
}

export function placeRoute(routing, route, { flagsOf, flagNames, flagValueOrder, selector }) {
  const entries = routing.entries.map((entry) => (namedIds(entry).includes(route.id) && entry.plane === route.plane ? withoutOperation(entry, route.id) : entry)).filter(Boolean);
  const at = entries.findIndex((entry) => entry.method === route.method && entry.path === route.path && entry.plane === route.plane);
  const base = { method: route.method, path: route.path, plane: route.plane };
  if (at < 0) {
    entries.push(selector ? { ...base, selector_options: [{ id: route.id, conditions: route.conditions ?? [] }] } : { ...base, id: route.id });
  } else if (selector) {
    const options = [...entries[at].selector_options, { id: route.id, conditions: route.conditions ?? [] }].sort((left, right) => Number(left.id) - Number(right.id));
    entries[at] = { ...entries[at], selector_options: options };
  } else {
    const ids = [...namedIds(entries[at]), route.id];
    entries[at] = flagEntry(base, ids.map((id) => ({ id, flags: id === route.id ? route.flags : flagsOf(id) })), flagNames, flagValueOrder);
  }
  entries.sort((left, right) => codeUnitCompare(left.method, right.method) || codeUnitCompare(left.path, right.path));
  return { ...routing, entries };
}
