import diagnostics from "../diagnostics.json" with { type: "json" };
import path from "node:path";
import { gitState } from "../../../upstream-refresh/lib/fetch/git.mjs";
import { requireSource } from "../../../upstream-refresh/lib/fetch/manifest.mjs";
import { matchingFiles } from "../../../upstream-refresh/lib/files.mjs";
import { createResolver, swaggerOperations } from "../../../upstream-refresh/lib/upstream/swagger.mjs";
import { fill } from "../template.mjs";

function swaggerFiles(source, directory) {
  if (source.files.glob) return matchingFiles(directory, source.files.glob);
  return source.files.list.map((file) => fill(file, { version: source.files.version }));
}

export function openSwaggerSource(cache, source) {
  const state = requireSource(cache, source.id);
  const directory = path.join(cache, source.id);
  const current = gitState(source, directory, state.ref);
  if (current.commit !== state.commit) throw new Error(fill(diagnostics.cacheMismatch, { source: source.id, cache, actual: current.commit, expected: state.commit }));
  const resolver = createResolver();
  const entries = swaggerFiles(source, directory).flatMap((file) => swaggerOperations(path.join(directory, file), resolver));
  const relative = (file) => path.relative(directory, file).split(path.sep).join("/");
  const locate = ({ file, pointer }) => {
    const entry = entries.find((candidate) => relative(candidate.file) === file && candidate.pointer === pointer);
    if (!entry) throw new Error(fill(diagnostics.missingUpstreamOperation, { source: source.id, commit: state.commit, file, pointer }));
    return entry;
  };
  const bare = (pathKey) => pathKey.split("?")[0];
  const candidates = (method, pathKey) => entries.filter((candidate) => candidate.method === method.toUpperCase() && bare(candidate.pathKey) === bare(pathKey));
  const basePath = (entry) => (resolver.load(entry.file).basePath ?? "").replace(/\/$/, "");
  return { source, state, resolver, locate, candidates, basePath };
}
