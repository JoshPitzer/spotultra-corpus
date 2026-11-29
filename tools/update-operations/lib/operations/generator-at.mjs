import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { readJson } from "../files.mjs";
import { authoringKeys, contractRules } from "../config.mjs";
import { fileAt, filesAt } from "../git.mjs";

async function generatorIn(directory, rules, readVocabulary) {
  const tool = path.join(directory, rules.tool);
  const { generateContract } = await import(pathToFileURL(path.join(tool, rules.generator)).href);
  const settings = readJson(path.join(tool, rules.config));
  const swagger = settings.swaggerConfig && readVocabulary(settings.swaggerConfig);
  const layout = settings.layoutConfig && readVocabulary(settings.layoutConfig);
  const operationKeys = authoringKeys(settings.authoring, layout);
  const contract = contractRules(settings, swagger, operationKeys);
  return (found, definitions, plane, id, executionIdentity) => generateContract({ definitions, operation: found.operation, method: found.method, plane: plane.name, id, executionIdentity, rules: contract });
}

export function workingGenerator(root, rules) {
  return generatorIn(root, rules, (file) => readJson(path.resolve(root, file)));
}

export async function generatorAt(root, commit, rules) {
  const files = filesAt(root, commit, [...rules.extract.map((entry) => `${rules.tool}/${entry}`), ...rules.sharedModules]);
  if (!files.includes(`${rules.tool}/${rules.generator}`)) throw new Error(fill(diagnostics.missingGenerator, { commit, tool: rules.tool, generator: rules.generator }));
  const directory = mkdtempSync(path.join(os.tmpdir(), rules.temporaryPrefix));
  try {
    for (const file of files) {
      const target = path.join(directory, file);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, fileAt(root, commit, file));
    }
    return await generatorIn(directory, rules, (file) => JSON.parse(fileAt(root, commit, file)));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}
