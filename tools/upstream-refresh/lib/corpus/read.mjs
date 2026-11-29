import { parameterSignature } from "../upstream/parameter.mjs";
import { messages, format } from "../config/text.mjs";
import { documentSyntax, formats } from "../config/policy.mjs";
import path from "node:path";
import { readJson } from "../files.mjs";
import { byCodeUnit } from "../order.mjs";
import { operationLifecycle } from "../upstream/lifecycle.mjs";
import { swaggerSignature } from "../upstream/signature.mjs";
import { createResolver, swaggerOperations } from "../upstream/swagger.mjs";

function specEntries(file, resolver, cache, rules) {
  if (!cache.has(file)) cache.set(file, swaggerOperations(file, resolver, rules));
  return cache.get(file);
}

function contractParameters(contract) {
  const groups = [
    [contract.path_parameters, documentSyntax.path],
    [contract.query_parameters, documentSyntax.query],
    [contract.header_parameters, documentSyntax.header],
  ];
  return groups.flatMap(([section, location]) => (section?.members ?? []).map((member) => parameterSignature(location, member.name, member.required)));
}

function withContractParameters(signature, contract) {
  const present = new Set(signature.parameters.map((entry) => entry.replace(/!$/, "")));
  const missing = contractParameters(contract).filter((entry) => !present.has(entry.replace(/!$/, "")));
  return { ...signature, parameters: [...signature.parameters, ...missing].sort(byCodeUnit) };
}

function replacementsOf(retired, corpus) {
  return (retired?.[corpus.replacedBy] ?? []).map((entry) => entry?.[corpus.replacement]).filter((operation) => typeof operation === "string");
}

function findSpecEntry(entries, id, specPlane, file, annotations) {
  const found = entries.filter((entry) => entry.operation[annotations.id] === id && entry.operation[annotations.plane] === specPlane);
  if (found.length !== 1) throw new Error(format(messages.read.operationCount, annotations.id, id, specPlane, file, found.length));
  return found[0];
}

export function readCorpus(root, config) {
  const index = readJson(path.join(root, config.corpus.index));
  const resolver = createResolver();
  const cache = new Map();
  const operations = [];
  for (const [plane, settings] of Object.entries(config.planes)) {
    for (const id of Object.keys(index.ids[plane] ?? {})) {
      const entry = index.ids[plane][id];
      const contract = readJson(path.join(root, plane, id, config.corpus.contract));
      const spec = findSpecEntry(specEntries(path.join(root, entry.path), resolver, cache, config.formats[formats.swagger]), id, settings.specPlane, entry.path, config.corpus.annotations);
      const retired = entry[config.corpus.retired];
      operations.push({
        plane,
        id,
        operationId: contract.operation,
        method: contract.method,
        contractPath: contract.path,
        pathKey: spec.pathKey,
        signature: withContractParameters(swaggerSignature(spec, resolver, config.formats[formats.swagger]), contract),
        lifecycle: operationLifecycle(spec.operation, config.lifecycle),
        spec: { file: entry.path, pointer: spec.pointer, lastUpdated: entry.last_updated },
        ...(retired === undefined ? {} : { retirement: { replacedBy: replacementsOf(retired, config.corpus) } }),
      });
    }
  }
  return operations.sort((left, right) => byCodeUnit(left.plane, right.plane) || Number(left.id) - Number(right.id));
}
