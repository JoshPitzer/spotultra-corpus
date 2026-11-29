import { checkNames } from "../../diagnostics.mjs";
import { enumUsage } from "../../corpus/inventory.mjs";
import { fieldOf, findKey } from "../../corpus/json-values.mjs";
import { contractFile } from "../../corpus/layout.mjs";
import { recordAddress } from "../../corpus/value-directory.mjs";
import { diagnostic } from "../failure.mjs";

export const enumMappingCheck = { name: checkNames.enumMapping, run };

function addressedMembers(corpus, contract, holder) {
  const address = recordAddress(holder, corpus.config.operation.value_record);
  return typeof address === "string" ? corpus.members.resolveMember(contract, address) : [];
}

function isListed(corpus, contract, usage, operation, members) {
  const mapped = new Set(
    usage
      .filter((entry) => fieldOf(entry, corpus.config.enum.mapping_keys.operation) === operation && typeof fieldOf(entry, corpus.config.enum.mapping_keys.member) === "string")
      .flatMap((entry) => corpus.members.resolveMember(contract, entry[corpus.config.enum.mapping_keys.member]))
      .flatMap(corpus.members.enumHolders),
  );
  return members.flatMap(corpus.members.enumHolders).some((node) => mapped.has(node));
}

function run(corpus) {
  const mappings = enumUsage(corpus);
  return corpus.operations.flatMap((operation) => operationFailures(corpus, mappings, operation));
}

function operationFailures(corpus, mappings, operation) {
  const contract = corpus.json(contractFile(corpus.config, operation.folder));
  if (contract === undefined) return [];
  return corpus.config.operation.enum_ref_files.flatMap((name) => {
    const file = `${operation.folder}/${name}`;
    const membersOf = name === corpus.config.operation.contract ? (holder) => [holder] : (holder) => addressedMembers(corpus, contract, holder);
    return findKey(corpus.json(file), corpus.config.enum.ref_key)
      .filter(({ value }) => mappings.has(value))
      .filter(({ value, holder }) => !isListed(corpus, contract, mappings.get(value).usage, operation.folder, membersOf(holder)))
      .map(({ location, value }) => diagnostic("enum_mapping_member_unlisted", mappings.get(value).file, { file, location, usage: corpus.config.enum.mapping_keys.usage }));
  });
}
