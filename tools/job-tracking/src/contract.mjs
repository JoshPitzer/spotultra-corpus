import path from "node:path";
import { readJson } from "../../update-operations/lib/files.mjs";
import { settings } from "./config.mjs";

const successful = new RegExp(settings.successStatus, "u");

export const vocabulary = (corpus) => corpus.config.contract.vocabulary;
export const acceptedStatus = (corpus) => vocabulary(corpus).acceptedStatus;
export const successVariants = (contract) => contract.response.variants.filter((variant) => successful.test(String(variant.status)));
export const successStatuses = (responses) => Object.keys(responses ?? {}).filter((status) => successful.test(status)).map(Number);
export const variantOf = (contract, status) => contract.response.variants.find((variant) => variant.status === status);
export const reference = (operation) => ({ plane: operation.plane, spotultra_id: operation.id });
export const readMethods = (corpus) => corpus.config.contract.readMethods;
export const isRead = (corpus, contract) => readMethods(corpus).includes(contract.method) || contract.effect === vocabulary(corpus).readEffect;
export const longRunningUpstream = (corpus, operation) => corpus.config.contract.longRunningFlags.some((flag) => operation.found?.operation[flag] === true);
const enumDefinition = (corpus, id) => {
  if (!corpus.enums.has(id)) corpus.enums.set(id, readJson(path.join(corpus.root, corpus.config.corpus.enumDirectory, String(id), corpus.config.corpus.enumFiles.definition)));
  return corpus.enums.get(id);
};
// Every value a member with the enum can hold: its values and its deprecated values, which stay valid and may still be answered.
export const enumValues = (corpus, id) => {
  const definition = enumDefinition(corpus, id);
  return [...definition.values, ...(definition.deprecated_values ?? []).map((entry) => entry.value)];
};
