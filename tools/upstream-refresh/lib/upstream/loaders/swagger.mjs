import { formats } from "../../config/policy.mjs";
import path from "node:path";
import { operationLifecycle } from "../lifecycle.mjs";
import { swaggerSignature } from "../signature.mjs";
import { swaggerFiles } from "../source-files.mjs";
import { createResolver, swaggerOperations } from "../swagger.mjs";
import { locationUrl } from "./location.mjs";

function swaggerRecord(source, state, directory, entry, resolver, config) {
  const file = path.relative(directory, entry.file).split(path.sep).join("/");
  return {
    operationId: entry.operation.operationId ?? null,
    method: entry.method,
    pathKey: entry.pathKey,
    signature: swaggerSignature(entry, resolver, config.formats[formats.swagger]),
    lifecycle: operationLifecycle(entry.operation, config.lifecycle),
    evidence: { file, pointer: entry.pointer, url: locationUrl(source, state, file) },
  };
}

export function loadSwagger(source, state, directory, config) {
  const resolver = createResolver();
  const { pinned, latest, latestVersion } = swaggerFiles(source, directory);
  const read = (files) =>
    files.flatMap((file) => swaggerOperations(path.join(directory, file), resolver, config.formats[formats.swagger]).map((entry) => swaggerRecord(source, state, directory, entry, resolver, config)));
  const records = read(pinned);
  const known = new Set(records.map((record) => record.operationId));
  const later = read(latest)
    .filter((record) => !known.has(record.operationId))
    .map((record) => ({ ...record, onlyInVersion: latestVersion }));
  return [...records, ...later];
}
