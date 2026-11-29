import { settings } from "./config.mjs";

const { body, header, separator, scope } = settings.addresses;
const members = (variant) => variant?.members ?? [];
const headers = (variant) => variant?.headers?.members ?? [];

export const bodyAddress = (name) => `${body}${name}`;
export const headerAddress = (name) => `${header}${name.toLowerCase()}`;
export const parameterAddress = (kind, name) => `${kind}${separator}${name}`;
export const hasMember = (variant, name) => members(variant).some((member) => member.name === name);
export const hasHeader = (variant, name) => headers(variant).some((member) => member.name === name.toLowerCase());

export function returned(variant, address) {
  if (typeof address !== "string") return undefined;
  if (address.startsWith(header)) return headers(variant).find((member) => member.name === address.slice(header.length).toLowerCase());
  if (address.startsWith(body)) return members(variant).find((member) => member.name === address.slice(body.length));
  return undefined;
}

export const returns = (variant, address) => returned(variant, address) !== undefined;

function parameters(corpus, contract, wanted) {
  return corpus.config.contract.parameterSections
    .filter(([kind]) => wanted === undefined || kind === wanted)
    .flatMap(([kind, section]) => (contract[section]?.members ?? []).map((member) => ({ address: parameterAddress(kind, member.name), member })));
}

export const takes = (corpus, contract, address) => parameters(corpus, contract).some((entry) => entry.address === address);
export const requiredInputs = (corpus, contract) => parameters(corpus, contract).filter(({ member }) => member.required && member.fixed_value === undefined).map(({ address }) => address);
export const scopeNames = (corpus, contract) => parameters(corpus, contract, scope).map(({ member }) => member.name);
export const scopeAddress = (name) => parameterAddress(scope, name);
