import { readFileSync } from "node:fs";
import path from "node:path";
import { applyRequest } from "../../lib/commands/apply.mjs";
import { createCorpus, request } from "./corpus.mjs";
import { commitAll, config, createUpstream, git, recordManifest, temporary, upstreamSwagger } from "./fixture.mjs";

export const SOURCE = "fabric-rest-api-specs";
export const SPEC = "tools/sources/authoring/widgets/actions/widget.json";
export const LIST = { file: "widget/swagger.json", pointer: 'paths["/workspaces/{workspaceId}/widgets"].get' };
export const GET = { file: "widget/swagger.json", pointer: 'paths["/workspaces/{workspaceId}/widgets/{widgetId}"].get' };
export const DELETE = { file: "widget/swagger.json", pointer: 'paths["/workspaces/{workspaceId}/widgets/{widgetId}"].delete' };
export const PROVENANCE = { repository: "https://example.invalid/docs.git", commit: "0".repeat(40), committed: "2026-11-10T00:00:00Z", file: "docs/page.md", pointer: "## Page", url: "https://example.invalid/docs/page.md" };

export function addRequest(commit) {
  return {
    source: SOURCE,
    commit,
    operations: [
      { action: "add", plane: "fabric", id: "228", spec: SPEC, label: "list", upstream: LIST },
      { action: "add", plane: "fabric", id: "229", spec: SPEC, label: "get", upstream: GET },
    ],
  };
}

export function widgetScenario({ versions = [upstreamSwagger(), upstreamSwagger({ withColor: true, withNew: true })], snapshot = null, seeded = true } = {}) {
  const directories = ["corpus", "cache", "base", "work"].map((name) => temporary(`update-operations-${name}-`));
  const [corpus, cache, baseCache, work] = directories.map((directory) => directory.directory);
  createCorpus(corpus);
  const upstream = createUpstream(cache, SOURCE, versions);
  const base = snapshot ? createUpstream(baseCache, SOURCE, [snapshot]) : null;
  if (base) recordManifest(baseCache, SOURCE, base.commits[0]);
  recordManifest(cache, SOURCE, upstream.commits[0]);
  let requests = 0;
  const scenario = {
    root: corpus,
    cache,
    baseCache: base ? baseCache : undefined,
    work,
    upstream,
    base,
    file: (relative) => path.join(corpus, relative),
    text: (relative) => readFileSync(path.join(corpus, relative), "utf8"),
    json: (relative) => JSON.parse(readFileSync(path.join(corpus, relative), "utf8")),
    status: () => git(corpus, ["status", "--porcelain", "--untracked-files=all"]),
    useCommit: (index) => recordManifest(cache, SOURCE, upstream.commits[index]),
    commit: () => commitAll(corpus),
    apply: (value, options = {}) => applyRequest({ root: corpus, cache, requestFile: request(work, `request-${(requests += 1)}.json`, value), config, ...options }),
    remove: () => directories.forEach((directory) => directory.remove()),
  };
  if (seeded) {
    scenario.apply(addRequest(upstream.commits[0]));
    scenario.commit();
  }
  return scenario;
}
