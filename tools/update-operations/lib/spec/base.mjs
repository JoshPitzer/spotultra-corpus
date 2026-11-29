import { importOperation } from "./import.mjs";

function similarity(left, right, prefix, weight) {
  return Object.keys(left)
    .filter((key) => !key.startsWith(prefix))
    .reduce((score, key) => score + (JSON.stringify(left[key]) === JSON.stringify(right[key]) ? weight : 0), 0);
}

export function importBase({ base, current, rules }) {
  if (!base || !current) return null;
  const imported = base
    .candidates(current.method, current.pathKey)
    .map((entry) => importOperation({ resolver: base.resolver, entry, rules }))
    .map((candidate) => ({ candidate, score: similarity(current.operation, candidate.operation, rules.annotationPrefix, rules.baseRanking.equalMember) + (candidate.pathKey === current.pathKey ? rules.baseRanking.exactPath : 0) }))
    .sort((left, right) => right.score - left.score);
  return imported[0]?.candidate ?? null;
}
