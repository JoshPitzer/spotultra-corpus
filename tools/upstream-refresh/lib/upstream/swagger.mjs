import { sharedSwagger } from "../config/swagger.mjs";
import { messages, format } from "../config/text.mjs";
import path from "node:path";
import { readJson } from "../files.mjs";

function pointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}

export function createResolver() {
  const documents = new Map();
  const load = (file) => {
    if (!documents.has(file)) documents.set(file, readJson(file));
    return documents.get(file);
  };
  const resolve = (node, file, seen = new Set()) => {
    if (!node || typeof node.$ref !== "string") return { node, file };
    const [target, pointer = ""] = node.$ref.split("#");
    const targetFile = target ? path.resolve(path.dirname(file), target) : file;
    const key = `${targetFile}#${pointer}`;
    if (seen.has(key)) throw new Error(format(messages.swagger.circularRef, node.$ref, file));
    seen.add(key);
    const resolved = pointer
      .split("/")
      .filter(Boolean)
      .map(pointerSegment)
      .reduce((current, segment) => current?.[segment], load(targetFile));
    if (resolved === undefined) throw new Error(format(messages.swagger.unresolvedRef, node.$ref, file));
    return resolve(resolved, targetFile, seen);
  };
  const tryResolve = (node, file) => {
    try {
      return resolve(node, file);
    } catch {
      return null;
    }
  };
  return { load, resolve, tryResolve };
}

export function swaggerOperations(file, resolver, rules = sharedSwagger()) {
  const document = resolver.load(file);
  const basePath = (document.basePath ?? "").replace(/\/$/, "");
  const operations = [];
  for (const section of rules.pathSections) {
    for (const [pathKey, item] of Object.entries(document[section] ?? {})) {
      for (const method of rules.methods.filter((name) => item[name])) {
        operations.push({
          file,
          pointer: `${section}["${pathKey}"].${method}`,
          method: method.toUpperCase(),
          pathKey: `${basePath}${pathKey}`,
          operation: item[method],
          sharedParameters: item.parameters ?? [],
        });
      }
    }
  }
  return operations;
}
