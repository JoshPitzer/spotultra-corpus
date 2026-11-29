import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { existsSync } from "node:fs";
import path from "node:path";
import { readJson, readText } from "../files.mjs";
import { printLike } from "../json/print.mjs";
import { newAuthoring } from "../spec/new-file.mjs";
import { loadEnums } from "./enums.mjs";

function parsed(file, text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(fill(diagnostics.invalidJson, { file, reason: error.message }));
  }
}

export function openWorkspace(root, config) {
  const specs = new Map();
  const texts = new Map();
  const workspace = {
    root,
    config,
    index: readJson(path.join(root, config.corpus.index)),
    routing: readJson(path.join(root, config.corpus.routing)),
    enums: loadEnums(root, config),
    specs,
    original: new Map(),
    folder: (plane, id) => path.join(root, plane, id),
    spec(relative) {
      if (!specs.has(relative)) {
        const file = path.join(root, relative);
        const text = existsSync(file) ? readText(file) : null;
        const document = text === null ? newAuthoring(relative, config) : parsed(file, text);
        texts.set(relative, text);
        specs.set(relative, document);
        workspace.original.set(relative, structuredClone(document));
      }
      return specs.get(relative);
    },
    specText(relative) {
      return printLike(specs.get(relative), texts.get(relative));
    },
  };
  return workspace;
}
