import { orderContract, resolveEnums } from "./finish.mjs";
import { mergeContracts } from "../merge.mjs";

export function refreshContract({ existing, before, after, store, rules, where }) {
  const outcome = { conflicts: [], notes: [] };
  const merged = mergeContracts(structuredClone(existing), before, after, outcome, rules);
  const enumActions = resolveEnums(merged, after, store, rules.parameterSections, where);
  return { contract: orderContract(merged, rules), conflicts: outcome.conflicts, notes: outcome.notes, enumActions };
}

export function newContract({ generated, store, rules, where }) {
  const contract = structuredClone(generated);
  const enumActions = resolveEnums(contract, generated, store, rules.parameterSections, where);
  return { contract: orderContract(contract, rules), conflicts: [], notes: [], enumActions };
}
