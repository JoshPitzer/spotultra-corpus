import { sourceKinds } from "../config/policy.mjs";
import { sha256 } from "../digest.mjs";
import { byCodeUnit } from "../order.mjs";

export function stateSummary(state) {
  if (state.kind !== sourceKinds.learn) return state;
  const lines = Object.keys(state.pages)
    .sort(byCodeUnit)
    .map((href) => `${href} ${state.pages[href]}`);
  return { kind: state.kind, toc: state.toc, retrieved: state.retrieved, pages: lines.length, digest: sha256(lines.join("\n")) };
}

function stateDate(state) {
  return (state.kind === sourceKinds.learn ? state.retrieved : state.committed).slice(0, 10);
}

export function asOfDate(states) {
  return Object.values(states).map(stateDate).sort(byCodeUnit).pop();
}
