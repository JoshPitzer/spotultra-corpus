import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { authoringParts } from "./location.mjs";

export function newAuthoring(specPath, config) {
  const parts = authoringParts(specPath, config.corpus);
  if (!parts) throw new Error(fill(diagnostics.invalidSpecPath, { file: specPath, folder: config.corpus.authoring }));
  const { info } = config.authoring;
  return {
    swagger: config.authoring.swagger.version,
    info: { title: fill(info.title, parts), version: info.version, description: fill(info.description, parts) },
    paths: {},
    definitions: {},
  };
}
