import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { deprecationSettings, retirementSettings } from "../../shared/retirement/settings.mjs";
import { loadConfig as loadRefreshConfig } from "../../upstream-refresh/lib/config.mjs";
import { codeUnitCompare, orderKeys } from "./order.mjs";
import { readJson } from "./files.mjs";

const SECTIONS = ["corpus", "authoring", "contract", "enums", "identity", "valueDirectory", "cards", "retirement", "routing", "merge", "request"];
const toolRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const repositoryRoot = path.resolve(toolRoot, "..", "..");

export function authoringKeys(authoring, layout) {
  return orderKeys({ ...authoring.operationKeys, ...layout?.annotations }, authoring.operationKeyOrder ?? []);
}

export function contractRules(config, swagger, operationKeys) {
  const formats = [...(config.contract.sharedFormats ?? []).map((key) => swagger[key]), ...config.contract.formats];
  return { ...config.contract, formats, swagger, operationKeys, mergeReasons: config.merge.reasons, mergePolicy: config.merge.contract };
}

export function loadConfig(file = path.join(toolRoot, "config.json")) {
  const config = readJson(file);
  const missing = SECTIONS.filter((key) => !config[key]);
  if (missing.length) throw new Error(fill(diagnostics.missingSettings, { file, missing: missing.join(", ") }));
  const layout = readJson(path.resolve(repositoryRoot, config.layoutConfig));
  const operationKeys = authoringKeys(config.authoring, layout);
  const refresh = loadRefreshConfig(path.join(repositoryRoot, config.upstreamConfig));
  const swagger = readJson(path.resolve(repositoryRoot, config.swaggerConfig));
  const planes = [...layout.planes].sort((left, right) => codeUnitCompare(left.directory, right.directory));
  const checkFile = path.join(repositoryRoot, config.checkConfig);
  const retirement = retirementSettings(checkFile, readJson, undefined, layout.paths);
  return {
    ...config,
    corpus: { ...config.corpus, planes, ...layout.paths },
    request: { ...config.request, date: retirement.date },
    plan: { ...config.plan, refresh: config.request.roles.readUpstream, add: config.request.roles.addFromUpstream },
    authoring: { ...config.authoring, operationKeys, swagger, flagParameters: refresh.release.switches, elementKeys: config.contract.elementKeys, mergeReasons: config.merge.reasons, mergePolicy: config.merge.spec },
    contract: { ...contractRules(config, swagger, operationKeys), longRunningFlags: swagger.longRunning },
    valueDirectory: { ...config.valueDirectory, swagger, parameterSections: config.contract.parameterSections, derivedOwnership: config.contract.vocabulary.responseOwnership },
    cards: { ...config.cards, frontMatter: layout.frontMatter.keys, optionalFrontMatter: layout.frontMatter.optional.keys },
    retirement: { ...config.retirement, marker: retirement },
    deprecation: { marker: deprecationSettings(checkFile, readJson) },
    refresh,
  };
}

export function planeOf(config, directory) {
  const plane = config.corpus.planes.find((candidate) => candidate.directory === directory);
  if (!plane) throw new Error(fill(diagnostics.unknownPlane, { plane: directory, planes: config.corpus.planes.map((candidate) => candidate.directory).join(", ") }));
  return plane;
}
