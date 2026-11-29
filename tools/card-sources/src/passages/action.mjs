import { documentationUrl } from "../sources/documentation.mjs";

export function actionFor(passage, verdict, config) {
  const { kind, source, action } = config.vocabulary;
  const rule = config.action_rules.find((candidate) =>
    (!candidate.kind || kind[candidate.kind] === passage.kind) &&
    (!candidate.attribution || source[candidate.attribution] === passage.attribution.kind) &&
    (!candidate.source || (Array.isArray(candidate.source) ? candidate.source : [candidate.source]).some((key) => source[key] === verdict.source)) &&
    (!candidate.same_document || passage.attribution.target === documentationUrl(verdict.document, config))
  );
  return action[rule.action];
}
