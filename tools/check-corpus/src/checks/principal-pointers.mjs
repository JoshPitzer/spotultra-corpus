import { names } from "../corpus/operation-reference.mjs";
import { checkNames, say } from "../diagnostics.mjs";
import { parseFrontMatter } from "../corpus/front-matter.mjs";
import { directoryRecords, recordAddress } from "../corpus/value-directory.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { cardFile, contractFile } from "../corpus/layout.mjs";
import { firstParagraph } from "../corpus/markdown-section.mjs";
import { retiredOperations } from "../corpus/retired.mjs";
import { diagnostic, failure } from "./failure.mjs";

export const principalPointersCheck = { name: checkNames.principalPointers, run };

const listOf = (value) => (Array.isArray(value) ? value : []);

function takesObjectId(member, rule, keys) {
  return member.kind === rule.kind && member.gap === rule.gap && new RegExp(rule.member).test(recordAddress(member, keys));
}

function takesSignInName(member, rule, keys) {
  if (member.kind !== rule.kind) return false;
  return listOf(member.accepts).some((entry) => entry.form === rule.accepts_form) || new RegExp(rule.member).test(recordAddress(member, keys));
}

function comparablePath(path, rule, side, placeholder) {
  const renamed = new Map(rule.segments.map((entry) => [entry[side], entry.object_id]));
  return path
    .replace(new RegExp(rule.path_prefix), "")
    .split("/")
    .map((segment) => (placeholder.test(segment) ? rule.placeholder : renamed.get(segment) ?? segment))
    .join("/");
}

function described(corpus, operation, rule) {
  const { config } = corpus;
  const contract = corpus.json(contractFile(config, operation.folder));
  const source = corpus.json(`${operation.folder}/${rule.value_source}`);
  const summary = corpus.text(`${operation.folder}/${cardFile(config, rule.summary.card)}`);
  if (contract === undefined || source === undefined || summary === undefined) return undefined;
  const members = listOf(directoryRecords(source, config.operation.value_record));
  const keys = config.operation.contract_keys;
  return {
    ...operation,
    label: `${operation.plane.name} ${operation.id}`,
    method: fieldOf(contract, keys.method),
    path: String(fieldOf(contract, keys.path) ?? ""),
    capability: parseFrontMatter(summary)?.[config.operation.front_matter.capability],
    object_id: members.some((member) => takesObjectId(member, rule.object_id, config.operation.value_record)),
    sign_in_name: members.some((member) => takesSignInName(member, rule.sign_in_name, config.operation.value_record)),
    summary,
  };
}

function section(text, label, boundary) {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => line.startsWith("### ") && names(line, label, boundary));
  if (start < 0) return undefined;
  const end = lines.findIndex((line, position) => position > start && line.startsWith("#"));
  return lines.slice(start + 1, end < 0 ? lines.length : end).join("\n");
}

export function principalPairs(corpus) {
  const rule = corpus.config.principal_pointers;
  const placeholder = new RegExp(`^${corpus.config.operation.template_placeholder}$`);
  const retired = retiredOperations(corpus);
  const operations = corpus.operations
    .filter((operation) => !retired.has(operation.folder))
    .map((operation) => described(corpus, operation, rule))
    .filter((operation) => operation !== undefined);
  const byId = operations.filter((operation) => operation.object_id);
  const byName = operations.filter((operation) => operation.sign_in_name && !operation.object_id);
  return byId.flatMap((left) =>
    byName
      .filter((right) => right.plane !== left.plane && right.method === left.method)
      .filter((right) =>
        (left.capability !== undefined && left.capability === right.capability)
        || comparablePath(left.path, rule.same_change, "object_id", placeholder) === comparablePath(right.path, rule.same_change, "sign_in_name", placeholder))
      .map((right) => ({ object_id: left, sign_in_name: right })),
  );
}

function recorded(corpus, rule) {
  const found = [];
  for (const operation of corpus.operations) {
    const file = `${operation.folder}/${rule.value_source}`;
    for (const member of listOf(directoryRecords(corpus.json(file), corpus.config.operation.value_record))) {
      for (const counterpart of listOf(member?.[rule.recorded.key]?.[rule.recorded.operations])) found.push({ folder: operation.folder, file, counterpart });
    }
  }
  return found;
}

function recordFailures(corpus, rule, pairs) {
  const noted = recorded(corpus, rule);
  const paired = (folder, counterpart) => pairs.some((pair) => pair.object_id.folder === folder && pair.sign_in_name.folder === counterpart);
  return [
    ...pairs
      .filter((pair) => !noted.some((entry) => entry.folder === pair.object_id.folder && entry.counterpart === pair.sign_in_name.folder))
      .map((pair) => diagnostic("principal_pointer_not_recorded", `${pair.object_id.folder}/${rule.value_source}`, { folder: pair.sign_in_name.folder, key: rule.recorded.key })),
    ...noted
      .filter((entry) => !paired(entry.folder, entry.counterpart))
      .map((entry) => diagnostic("principal_pointer_not_a_pair", entry.file, { counterpart: entry.counterpart, key: rule.recorded.key })),
  ];
}

function run(corpus) {
  const { config } = corpus;
  const rule = config.principal_pointers;
  const choiceOf = (operation) => `${operation.folder}/${cardFile(config, rule.choice.card)}`;
  const pairs = principalPairs(corpus);
  return [...recordFailures(corpus, rule, pairs), ...pairs.flatMap((pair) => {
    const failures = [];
    const summaryFile = `${pair.object_id.folder}/${cardFile(config, rule.summary.card)}`;
    const paragraph = firstParagraph(pair.object_id.summary, rule.summary.heading);
    if (paragraph === undefined || !names(paragraph, pair.sign_in_name.label, config.operation_reference)) {
      failures.push(failure("principal_pointer_missing", summaryFile, say("principal_summary_missing", { heading: rule.summary.heading, label: pair.sign_in_name.label })));
    }
    for (const [from, to] of [[pair.object_id, pair.sign_in_name], [pair.sign_in_name, pair.object_id]]) {
      const text = corpus.text(choiceOf(from));
      if (text === undefined) continue;
      const entry = section(text, to.label, config.operation_reference);
      if (entry === undefined) failures.push(failure("principal_pointer_missing", choiceOf(from), say("principal_choice_missing", { label: to.label, phrase: rule.choice.phrase })));
      else if (!entry.includes(rule.choice.phrase)) failures.push(diagnostic("principal_pointer_unexplained", choiceOf(from), { label: to.label, phrase: rule.choice.phrase }));
    }
    return failures;
  })];
}
