import cli from "../cli.json" with { type: "json" };
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { sourceById } from "../../../upstream-refresh/lib/config.mjs";
import { openSwaggerSource } from "./cache.mjs";

export function openRequestSources(request, { cache, baseCache }, config) {
  if (request.source === undefined) return { upstream: null, base: null };
  const source = sourceById(config.refresh, request.source);
  const upstream = openSwaggerSource(cache, source);
  if (request.commit !== upstream.state.commit) throw new Error(fill(diagnostics.requestCommitMismatch, { source: request.source, expected: request.commit, actual: upstream.state.commit }));
  if (request.base === undefined) return { upstream, base: null };
  const base = openSwaggerSource(baseCache, source);
  if (base.state.commit !== request.base) throw new Error(fill(diagnostics.baseMismatch, { option: cli.options.baseCache, expected: request.base, actual: base.state.commit }));
  return { upstream, base };
}
