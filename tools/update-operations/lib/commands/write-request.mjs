import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import path from "node:path";
import { repositoryRoot } from "../config.mjs";
import { createSink } from "../write/sink.mjs";

export function writeRequest(request, out, config) {
  if (!out) return request;
  const file = path.resolve(out);
  const relative = path.relative(path.resolve(repositoryRoot, config.requests), file);
  if (relative === "" || relative.startsWith("..") || path.isAbsolute(relative)) throw new Error(fill(diagnostics.requestOutside, { folder: config.requests, file }));
  const sink = createSink(repositoryRoot);
  sink.json(file, request);
  sink.flush();
  return { written: path.relative(repositoryRoot, file).split(path.sep).join("/"), operations: request[config.request.sections.operations].length };
}
