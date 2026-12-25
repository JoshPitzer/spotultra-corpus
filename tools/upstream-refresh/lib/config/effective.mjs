import path from "node:path";
import { readJson } from "../files.mjs";
import { toolRoot } from "../locations.mjs";
import { resolveSwagger } from "./swagger.mjs";

export function effectiveConfig(raw) {
  const config = resolveSwagger(raw);
  if (config?.corpus?.layout === undefined) return config;
  const { layout, ...corpus } = config.corpus;
  const { paths, annotations } = readJson(path.resolve(toolRoot, layout));
  return { ...config, pages: { ...config.pages, index: paths?.itemIndex }, corpus: { ...corpus, index: paths?.index, contract: paths?.contract, annotations } };
}
