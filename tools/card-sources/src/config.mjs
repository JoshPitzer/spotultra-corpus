import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fill } from "../../shared/template.mjs";

const configFile = fileURLToPath(new URL("../config.json", import.meta.url));

export function loadConfig(file = configFile) {
  const config = JSON.parse(readFileSync(file, "utf8"));
  const readSettings = (relative) => JSON.parse(readFileSync(path.resolve(path.dirname(file), relative), "utf8"));
  const layout = readSettings(config.layout_file);
  const swagger = readSettings(config.swagger_file);
  const optionNames = Object.fromEntries(Object.entries(config.cli.valued).map(([flag, name]) => [name, flag]));
  return {
    ...config,
    planes: layout.planes,
    cards: layout.paths.cards,
    index_file: layout.paths.index,
    execution_identity_file: layout.paths.identity,
    locator_policy: { ...config.locator_policy, paths: swagger.pathSections[0], annotations: layout.annotations },
    optionNames,
    patterns: compile(config, layout.paths.authoring, swagger.pathSections[0]),
  };
}

function regexLiteral(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function compile(config, authoring, paths) {
  const substitutions = { authoring: regexLiteral(authoring), paths: regexLiteral(paths) };
  return {
    reference: new RegExp(config.sources.reference),
    documentation: new RegExp(config.sources.documentation),
    spec: new RegExp(fill(config.sources.spec, substitutions)),
    documentationSource: new RegExp(config.sources.documentation_source),
    specSource: new RegExp(fill(config.sources.spec_source, substitutions)),
    urlInText: new RegExp(config.url_in_text, "g"),
    urlTrailing: new RegExp(config.url_trailing),
    ellipsis: new RegExp(config.ellipsis),
    sentenceBreak: new RegExp(config.sentence_break),
    locatorSuffix: new RegExp(fill(config.locator_suffix, substitutions)),
    locatorItem: new RegExp(fill(config.locator_item_pattern, substitutions), "g"),
    listItem: new RegExp(config.list_item),
    inlineCode: new RegExp(config.inline_code, "g"),
    plainMask: new RegExp(fill(config.plain_mask, { inlineCode: config.inline_code }), "g"),
    pagePath: config.documentation.page_path.map((pattern) => new RegExp(pattern)),
    sampleId: new RegExp(config.sample_id.pattern, "g"),
    token: new RegExp(config.normalize.token, "gu"),
    replace: config.normalize.replace.map(([pattern, value]) => [new RegExp(pattern, "g"), value]),
  };
}
