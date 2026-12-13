import { matching } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";

const PLACEHOLDER = new RegExp(matching.placeholder, "g");
const PLACEHOLDER_VALUE = new RegExp(matching.placeholderValue);

export function normalisedPath(pathKey) {
  const [route] = pathKey.split("?");
  return route.replace(PLACEHOLDER, () => matching.canonicalPlaceholder).replace(/\/+$/, "").toLowerCase() || "/";
}

export function discriminators(pathKey) {
  const query = pathKey.split("?")[1] ?? "";
  return query
    .split("&")
    .filter((pair) => pair.includes("=") && !pair.startsWith(matching.ignoredQueryPrefix))
    .filter((pair) => !PLACEHOLDER_VALUE.test(pair.split("=")[1]))
    .map((pair) => pair.toLowerCase())
    .sort(byCodeUnit);
}

export function routeKey(method, pathKey) {
  return `${method} ${normalisedPath(pathKey)}`;
}

export function queryKey(method, pathKey, pairs) {
  const route = routeKey(method, pathKey);
  return pairs.length ? `${route}?${pairs.join("&")}` : route;
}

export function matchKey(mode, { method, pathKey, operationId }) {
  if (mode === matching.modes.operation) return operationId;
  if (mode === matching.modes.path) return routeKey(method, pathKey);
  return queryKey(method, pathKey, discriminators(pathKey));
}

export function exclusionKey(mode, entry) {
  return matchKey(mode, { method: entry.method, pathKey: entry.path ?? "", operationId: entry.operationId });
}
