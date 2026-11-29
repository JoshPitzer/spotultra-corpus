import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";

export function utcTimestamp(value) {
  const time = Date.parse(value);
  if (Number.isNaN(time)) throw new Error(fill(diagnostics.invalidTime, { value }));
  return new Date(time).toISOString().replace(/\.[0-9]{3}Z$/, "Z");
}

export function latestTimestamp(values) {
  return values.reduce((latest, value) => (latest === undefined || Date.parse(value) > Date.parse(latest) ? value : latest), undefined);
}
