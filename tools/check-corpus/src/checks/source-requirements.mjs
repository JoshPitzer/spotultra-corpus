import { checkNames, say } from "../diagnostics.mjs";
import { generateContract } from "../../../update-operations/lib/contract/generate.mjs";
import { loadConfig as loadGeneratorConfig } from "../../../update-operations/lib/config.mjs";
import { findOperation } from "../../../update-operations/lib/spec/authoring.mjs";
import { compareObligations } from "../corpus/enforcement.mjs";
import { enumDefinitions, indexedOperations, sourceOf } from "../corpus/inventory.mjs";
import { fieldOf, isRecord } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { sourceObligations } from "../corpus/obligations.mjs";
import { schemaReader } from "../corpus/source-schema.mjs";
import { failure } from "./failure.mjs";

export const sourceRequirementsCheck = { name: checkNames.sourceRequirements, run };

// Every value the enum accepts, current and deprecated: a discriminator's domain holds both.
// Deprecated values (docs/formats/enums.md) are moved out of `values` and stay valid wherever the enum is used.
function knownValues(definition, enumKeys, deprecatedSettings) {
  const values = definition[enumKeys.values];
  const deprecated = definition[deprecatedSettings.key];
  if (!Array.isArray(values) || !Array.isArray(deprecated)) return values;
  return [...values, ...deprecated.filter(isRecord).map((entry) => entry[deprecatedSettings.entry_keys.value])];
}

function bodySchema(operation, location) {
  const parameter = (Array.isArray(operation.parameters) ? operation.parameters : []).find((entry) => entry?.in === location);
  return parameter?.schema;
}

function generatedBody(generator, found, definitions, plane, id, contract) {
  return generateContract({ definitions, operation: found.operation, method: found.method, plane, id, executionIdentity: fieldOf(contract, generator.identityKey), rules: generator.rules });
}

function convertAddress(path, from, to) {
  if (typeof path !== "string" || (from.element === to.element && from.separator === to.separator)) return path;
  return path.split(from.element).map((part) => part.split(from.separator).join(to.separator)).join(to.element);
}

function groupsOf(contract, keys, outputKeys = keys) {
  const listed = fieldOf(fieldOf(contract, keys.body), keys.member_groups);
  return (Array.isArray(listed) ? listed : []).map((group) => JSON.stringify({ choose: fieldOf(group, keys.choose), members: Array.from(fieldOf(group, keys.members) ?? [], (path) => convertAddress(path, keys, outputKeys)).sort() }));
}

function groupProblems(fresh, generatedKeys, contract, keys) {
  const sourced = groupsOf(fresh, generatedKeys, keys);
  const published = groupsOf(contract, keys);
  return [
    ...sourced.filter((group) => !published.includes(group)).map((group) => ({ kind: keys.codes.group_mismatch, path: keys.member_groups, detail: say("group_missing_in_contract", { group }) })),
    ...published.filter((group) => !sourced.includes(group)).map((group) => ({ kind: keys.codes.group_mismatch, path: keys.member_groups, detail: say("group_missing_in_source", { group }) })),
  ];
}

function run(corpus) {
  const settings = corpus.config.source_requirements;
  const keys = settings.keys;
  const generatorConfig = loadGeneratorConfig();
  const operationKeys = { ...generatorConfig.authoring.operationKeys, id: corpus.config.sources.id_key, plane: corpus.config.sources.plane_key };
  const generator = { rules: { ...generatorConfig.contract, operationKeys }, identityKey: settings.execution_identity_key };
  const vocabulary = generator.rules.vocabulary;
  const generatedKeys = {
    ...corpus.config.generated_contract_format,
    uncontrolled: keys.uncontrolled,
    codes: keys.codes,
    derived: vocabulary.responseOwnership,
    always: vocabulary.wrapperAlways,
  };
  const enumKeys = corpus.config.enum.definition_keys;
  const deprecatedSettings = corpus.config.enum.deprecated_values;
  const enums = enumDefinitions(corpus);
  const enumValues = (id) => {
    const definition = enums.get(id);
    return isRecord(definition) ? { values: knownValues(definition, enumKeys, deprecatedSettings), closed: definition[enumKeys.closed] } : undefined;
  };
  const pattern = new RegExp(corpus.config.sources.definition_reference);
  const failures = [];
  const used = new Set();
  const listed = fieldOf(corpus.exceptions.json(settings.exceptions_file), settings.exceptions_key);
  const exceptions = Array.isArray(listed) ? listed.filter(isRecord) : [];
  const excepted = (key, problem) => {
    const at = exceptions.findIndex((entry) => entry.operation === key && entry.path === problem.path && entry.code === problem.kind);
    if (at >= 0) used.add(at);
    return at >= 0;
  };
  for (const [key, operation] of indexedOperations(corpus)) {
    if (fieldOf(operation.entry, corpus.config.retirement.key) !== undefined) continue;
    const spec = sourceOf(operation);
    const document = corpus.sources.json(spec);
    const contractPath = contractFile(corpus.config, `${operation.plane.directory}/${operation.id}`);
    const contract = corpus.json(contractPath);
    if (!isRecord(document) || !isRecord(contract)) continue;
    const found = findOperation(document, operation.plane.name, operation.id, operationKeys);
    const schema = found === null ? undefined : bodySchema(found.operation, corpus.config.sources.body_parameter_location);
    if (schema === undefined || fieldOf(fieldOf(fieldOf(contract, keys.body), keys.root), keys.type) !== keys.object) continue;
    const definitions = isRecord(document[corpus.config.sources.definitions_key]) ? document[corpus.config.sources.definitions_key] : {};
    const reader = schemaReader(definitions, pattern, corpus.config.sources.discriminator_key, generator.rules.swagger.discriminatorValue);
    const obligations = sourceObligations(reader, schema, keys);
    const freshObligations = keys.separator === generatedKeys.separator && keys.element === generatedKeys.element
      ? obligations : sourceObligations(reader, schema, generatedKeys);
    const fresh = generatedBody(generator, found, definitions, operation.plane.name, operation.id, contract);
    for (const problem of compareObligations(freshObligations, fresh, enumValues, generatedKeys)) {
      if (!excepted(key, { ...problem, path: convertAddress(problem.path, generatedKeys, keys) })) failures.push(failure(problem.kind, spec, say("fresh_requirement", { key, path: problem.path, detail: problem.detail })));
    }
    for (const problem of [...compareObligations(obligations, contract, enumValues, keys), ...groupProblems(fresh, generatedKeys, contract, keys)]) {
      if (!excepted(key, problem)) failures.push(failure(problem.kind, contractPath, say("published_requirement", { key, path: problem.path, detail: problem.detail })));
    }
  }
  exceptions.forEach((entry, at) => {
    if (!used.has(at)) failures.push(failure(keys.codes.exception_unused, settings.exceptions_file, say("unused_exception", { operation: entry.operation, path: entry.path, code: entry.code })));
  });
  return failures;
}
