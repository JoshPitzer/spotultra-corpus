import { messages, format } from "../config/text.mjs";
import { formats } from "../config/policy.mjs";
import { matchKey } from "../compare/keys.mjs";
import { byCodeUnit } from "../order.mjs";
import { loadEndpointDocs } from "./loaders/endpoint-docs.mjs";
import { loadLearn } from "./loaders/learn.mjs";
import { loadSwagger } from "./loaders/swagger.mjs";

const LOADERS = { [formats.swagger]: loadSwagger, [formats.learn]: loadLearn, [formats.endpoint]: loadEndpointDocs };

export function loadUpstream(source, state, directory, config) {
  const records = LOADERS[source.format](source, state, directory, config);
  if (!records.length) throw new Error(format(messages.catalogue.emptySource, source.id, directory));
  const byKey = new Map();
  for (const record of records) {
    const key = matchKey(source.match, record);
    const existing = byKey.get(key);
    if (existing) existing.duplicates = [...(existing.duplicates ?? []), record.evidence];
    else byKey.set(key, { ...record, source: source.id, plane: source.plane, key });
  }
  return [...byKey.values()].sort((left, right) => byCodeUnit(left.key, right.key));
}
