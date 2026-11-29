import { checkNames, say } from "../../diagnostics.mjs";
import { indexedOperations } from "../../corpus/inventory.mjs";
import { fieldOf } from "../../corpus/json-values.mjs";
import { contractFile, mappingFile } from "../../corpus/layout.mjs";
import { diagnostic } from "../failure.mjs";

export const enumUsageCheck = { name: checkNames.enumUsage, run };

const carriesEnum = (holders, id, key) => holders.some((holder) => fieldOf(holder, key) === id);

function run(corpus) {
  const operations = indexedOperations(corpus);
  return corpus.enums.flatMap((enumeration) => {
    const file = mappingFile(corpus.config, enumeration.folder);
    const mapping = corpus.json(file);
    if (mapping === undefined) return [];
    const usage = fieldOf(mapping, corpus.config.enum.mapping_keys.usage);
    if (!Array.isArray(usage)) return [diagnostic("enum_mapping_malformed", file, { usage: corpus.config.enum.mapping_keys.usage })];
    const context = { corpus, operations, id: Number(enumeration.id), file, listed: new Map() };
    return usage.flatMap((entry, position) => usageFailures(context, entry, position));
  });
}

function usageFailures({ corpus, operations, id, file, listed }, entry, position) {
  const label = say("usage_position", { position, usage: corpus.config.enum.mapping_keys.usage });
  const operation = fieldOf(entry, corpus.config.enum.mapping_keys.operation);
  const member = fieldOf(entry, corpus.config.enum.mapping_keys.member);
  if (typeof operation !== "string" || typeof member !== "string") {
    return [diagnostic("enum_usage_malformed", file, { label, operationKey: corpus.config.enum.mapping_keys.operation, memberKey: corpus.config.enum.mapping_keys.member })];
  }
  const pair = JSON.stringify([operation, member]);
  if (listed.has(pair)) {
    return [diagnostic("enum_usage_repeated", file, { usage: corpus.config.enum.mapping_keys.usage, label, operation, member, first: listed.get(pair) })];
  }
  listed.set(pair, position);
  if (!operations.has(operation)) {
    return [diagnostic("enum_usage_operation_unknown", file, { label, operation })];
  }
  const contract = corpus.json(contractFile(corpus.config, operation));
  if (contract === undefined) return [];
  const nodes = corpus.members.resolveMember(contract, member);
  if (nodes.length === 0) {
    return [diagnostic("enum_usage_member_unknown", file, { label, operation, member })];
  }
  if (nodes.some((node) => carriesEnum(corpus.members.enumHolders(node), id, corpus.config.enum.ref_key))) return [];
  return [diagnostic("enum_usage_member_mismatch", file, { ref: corpus.config.enum.ref_key, label, operation, member, id })];
}
