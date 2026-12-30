import path from "node:path";
import { readJson } from "../files.mjs";
import { toolRoot } from "../locations.mjs";
import { documentSyntax } from "./policy.mjs";
import { resolveSwagger } from "./swagger.mjs";

function resolveMonths(config) {
  const pattern = config?.lifecycle?.datePattern;
  if (typeof pattern !== "string") return config;
  return { ...config, lifecycle: { ...config.lifecycle, datePattern: pattern.split("{months}").join(documentSyntax.months.join("|")) } };
}

export function effectiveConfig(raw) {
  const config = resolveMonths(resolveSwagger(raw));
  if (config?.corpus?.layout === undefined) return config;
  const { layout, retirement, ...corpus } = config.corpus;
  const { planes, paths, annotations } = readJson(path.resolve(toolRoot, layout));
  const { key: retired, fields, replacement_fields: entryFields } = readJson(path.resolve(toolRoot, retirement)).retirement;
  return {
    ...config,
    planes: Object.fromEntries(planes.map(({ directory, name }) => [directory, { specPlane: name }])),
    pages: { ...config.pages, index: paths?.itemIndex },
    corpus: { ...corpus, retired, replacedBy: fields.replaced_by, replacement: entryFields.operation, index: paths?.index, contract: paths?.contract, annotations },
  };
}
