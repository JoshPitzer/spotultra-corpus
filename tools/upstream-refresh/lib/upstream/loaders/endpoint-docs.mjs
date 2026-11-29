import path from "node:path";
import { matchKey } from "../../compare/keys.mjs";
import { readText } from "../../files.mjs";
import { documentEndpoints } from "../endpoint-docs.mjs";
import { globbedFiles } from "../source-files.mjs";
import { locationUrl } from "./location.mjs";

export function loadEndpointDocs(source, state, directory) {
  const byKey = new Map();
  for (const file of globbedFiles(source, directory)) {
    for (const endpoint of documentEndpoints(readText(path.join(directory, file)), file, source.bases)) {
      const key = matchKey(source.match, endpoint);
      const record = byKey.get(key) ?? {
        operationId: null,
        method: endpoint.method,
        pathKey: endpoint.pathKey,
        signature: null,
        lifecycle: { deprecated: false, preview: false },
        evidence: { mentions: [] },
      };
      record.evidence.mentions.push(`${locationUrl(source, state, file)}#L${endpoint.line}`);
      byKey.set(key, record);
    }
  }
  return [...byKey.values()];
}
