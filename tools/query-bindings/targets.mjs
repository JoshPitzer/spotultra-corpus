import path from "node:path";
import { loadConfig } from "../update-operations/lib/config.mjs";
import { readIfExists, readJson } from "../update-operations/lib/files.mjs";
import { say, settings } from "./config.mjs";

const { corpus, contract: rules } = loadConfig();
const sections = new Map([...rules.parameterSections, settings.address.body]);

function inputs(contract) {
  return [...sections].flatMap(([location, section]) => (contract[section]?.members ?? [])
    .filter((member) => member[settings.fixed] === undefined)
    .map(({ name, required }) => ({ address: location + settings.address.separator + name, required: required === true })));
}

export function livenessProblems(root, where, operation) {
  const { ids } = readJson(path.join(root, corpus.index));
  const [plane, id] = String(operation).split(settings.operationSeparator);
  const entry = ids[plane]?.[id];
  return entry === undefined || entry[settings.retired] !== undefined ? [say("operationUnknown", { where, operation })] : [];
}

export function operationProblems(root, where, operation, input) {
  const unknown = livenessProblems(root, where, operation);
  if (unknown.length) return unknown;
  const taken = inputs(readJson(path.join(root, operation, corpus.contract)));
  return [
    ...Object.keys(input).filter((given) => !taken.some(({ address }) => address === given)).map((given) => say("inputUnknown", { where, operation, input: given })),
    ...taken.filter(({ address, required }) => required && !Object.hasOwn(input, address)).map(({ address }) => say("inputMissing", { where, operation, input: address })),
  ];
}

function rejectionHolds(rejection) {
  const { codes, text } = rejection ?? {};
  if (!Array.isArray(codes) || codes.length === 0 || !codes.every(Number.isInteger) || typeof text?.source !== "string") return false;
  try { return new RegExp(`${text.source}|`, text.flags).exec("").length === 2; } catch { return false; }
}

function effectProblems(where, { effect, rejection }) {
  if (!Object.values(settings.effects).includes(effect)) return [say("effectUnknown", { where, effect })];
  return effect === settings.effects.read || rejectionHolds(rejection) ? [] : [say("rejectionInvalid", { where })];
}

export function toolProblems(root, where, { server, name: tool, ...outcome }, input) {
  const known = readIfExists(path.join(root, corpus.servers, server, corpus.serverTools))?.[tool];
  if (known === undefined) return [say("toolUnknown", { where, server, tool })];
  return [
    ...effectProblems(where, outcome),
    ...Object.keys(input).filter((argument) => !known.includes(argument)).map((argument) => say("argumentUnknown", { where, server, tool, argument })),
  ];
}
