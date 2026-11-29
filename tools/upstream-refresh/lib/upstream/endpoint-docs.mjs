import { requestLine } from "./request-line.mjs";
import { documentSyntax } from "../config/policy.mjs";

function basePrefix(bases, base, file) {
  const entry = bases[base];
  if (entry === undefined) return null;
  if (typeof entry === "string") return entry;
  const family = Object.keys(entry).find((name) => file.split("/").pop().includes(name));
  return family === undefined ? null : entry[family];
}

export function documentEndpoints(text, file, bases) {
  const endpoints = [];
  const pattern = requestLine(documentSyntax.endpointRequest);
  text.split(/\r?\n/).forEach((line, index) => {
    const match = pattern(line.replace(/<[^>]*>/g, (placeholder) => placeholder.replace(/\s+/g, "_")));
    if (!match) return;
    const prefix = basePrefix(bases, match[2], file);
    if (prefix === null) return;
    endpoints.push({ method: match[1], pathKey: `${prefix}${match[3] ?? ""}`, line: index + 1 });
  });
  return endpoints;
}
