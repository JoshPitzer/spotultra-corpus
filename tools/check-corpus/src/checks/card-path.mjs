import { checkNames, say } from "../diagnostics.mjs";
import { operationCards } from "../corpus/cards.mjs";
import { indexedOperations, sourceOf } from "../corpus/inventory.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { releaseFlags } from "../corpus/routing-entries.mjs";
import { annotates, sourceAnnotations } from "../corpus/source-operations.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";

export const cardPathCheck = { name: checkNames.cardPath, run };

const querySeparator = "?";
const parameterSeparator = "&";
const valueSeparator = "=";

function splitPath(path) {
  const separator = path.indexOf(querySeparator);
  return separator < 0 ? { route: path, query: undefined } : { route: path.slice(0, separator), query: path.slice(separator + 1) };
}

function allowedQueries(rule, contract, section, { sectionMembers, isRequired, memberName, memberType }) {
  const flags = sectionMembers(contract, section).filter((member) => isRequired(member) && rule.names.includes(memberName(member)));
  if (flags.length === 0) return [undefined];
  if (flags.length > 1 || memberType(flags[0]) !== rule.type) return [];
  return rule.values.map((value) => `${memberName(flags[0])}${valueSeparator}${value}`);
}

function describeAllowed(queries, type) {
  if (queries.length === 0) return say("release_flag_type", { type });
  if (queries[0] === undefined) return say("release_flag_missing");
  return say("release_flag_allowed", { queries: queries.join(" or ") });
}

function routedQuery(option) {
  if (option === undefined) return undefined;
  return { query: option.value === null ? undefined : `${option.flag}${valueSeparator}${option.value}` };
}

function sourceQuery(corpus, annotations, indexed, operation) {
  const spec = sourceOf(indexed.get(operation.folder) ?? {});
  const matches = (annotations.get(spec) ?? []).filter((annotation) => annotates(annotation, operation));
  if (matches.length !== 1) return undefined;
  const { names } = corpus.config.operation.release_flag;
  const fullPath = fieldOf(matches[0].holder, corpus.config.sources.full_path_key);
  const { query } = splitPath(typeof fullPath === "string" ? fullPath : "");
  const flags = (query ?? "").split(parameterSeparator).filter((parameter) => names.includes(parameter.split(valueSeparator)[0]));
  return { spec, key: corpus.config.sources.full_path_key, query: flags.length === 0 ? undefined : flags.join(parameterSeparator) };
}

function run(corpus) {
  const { config } = corpus;
  const flags = releaseFlags(corpus);
  const annotations = sourceAnnotations(corpus);
  const indexed = indexedOperations(corpus);
  const context = { key: config.operation.front_matter.path, routing: config.root.routing, type: config.operation.release_flag.type };
  return corpus.operations.flatMap((operation) => {
    const contract = corpus.json(contractFile(config, operation.folder));
    if (contract === undefined) return [];
    const expected = {
      route: fieldOf(contract, config.operation.contract_keys.path),
      queries: allowedQueries(config.operation.release_flag, contract, config.operation.contract_keys.query_parameters, corpus.members),
      routed: routedQuery(flags.get(operation.folder)),
      source: sourceQuery(corpus, annotations, indexed, operation),
    };
    return operationCards(corpus, operation)
      .filter(({ fields }) => fields !== undefined)
      .flatMap(({ file, fields }) => pathFailures({ ...context, file }, fields[context.key], expected));
  });
}

function pathFailures({ file, key, routing, type }, path, { route, queries, routed, source }) {
  if (typeof path !== "string") return [failure("card_path_mismatch", file, say("card_path_expected", { key, value: shown(path), expected: shown(route) }))];
  const { route: cardRoute, query } = splitPath(path);
  const found = say("card_query", { query: shown(query) });
  const failures = [];
  if (cardRoute !== route) {
    failures.push(diagnostic("card_path_mismatch", file, { key, value: shown(cardRoute), expected: shown(route) }));
  }
  if (!queries.includes(query)) failures.push(diagnostic("card_path_query_mismatch", file, { found, allowed: describeAllowed(queries, type) }));
  if (routed !== undefined && routed.query !== query) {
    failures.push(diagnostic("card_path_flag_mismatch", file, { found, routing, query: shown(routed.query) }));
  }
  if (source !== undefined && source.query !== query) {
    failures.push(diagnostic("card_path_source_mismatch", file, { found, key: source.key, spec: source.spec, query: shown(source.query) }));
  }
  return failures;
}
