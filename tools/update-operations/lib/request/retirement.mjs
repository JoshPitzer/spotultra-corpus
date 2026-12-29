import { markerProblems } from "../../../shared/retirement/marker.mjs";
import { planeIdKey } from "./plane-ids.mjs";

export function markerOf(entry, fields) {
  return Object.fromEntries(Object.values(fields).filter((key) => Object.hasOwn(entry, key)).map((key) => [key, entry[key]]));
}

export function isRetired(index, planeId, rules) {
  const [plane, id] = planeId.split("/");
  return index.ids[plane]?.[id]?.[rules.key] !== undefined;
}

export function markerContext(entry, rules, { index, config, retiring }) {
  return {
    rules,
    self: `${entry.plane}/${entry.id}`,
    planeId: (value) => planeIdKey(value, config),
    isIndexed: (planeId) => {
      const [plane, id] = planeId.split("/");
      return Boolean(index.ids[plane]?.[id]);
    },
    isRetired: (planeId) => retiring.has(planeId) || isRetired(index, planeId, config.retirement.marker),
  };
}

export function checkRetirement(problems, where, entry, context) {
  const rules = context.config.retirement.marker;
  for (const { field, message } of markerProblems(markerOf(entry, rules.fields), markerContext(entry, rules, context))) problems.add(where, field, message);
}
