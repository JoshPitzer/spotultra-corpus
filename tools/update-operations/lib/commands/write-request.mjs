import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { repositoryRoot } from "../config.mjs";
import { serializeJson } from "../files.mjs";

export function writeRequest(request, out, config) {
  if (!out) return request;
  const file = path.resolve(out);
  const relative = path.relative(repositoryRoot, file);
  if (relative === "" || !(relative.startsWith("..") || path.isAbsolute(relative))) throw new Error(fill(diagnostics.requestInside, { file }));
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, serializeJson(request));
  return { written: file, operations: request[config.request.sections.operations].length };
}
