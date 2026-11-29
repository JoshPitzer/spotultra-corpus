import { fill } from "../shared/template.mjs";

const text = (value) => typeof value === "string" && value.length > 0;
const names = (values) => Array.isArray(values) && values.every(text);
const count = (value) => Number.isSafeInteger(value) && value >= 0;

export function diagnostic(template, code, detail) {
  return fill(template, { code, detail });
}

function relativeFile(value) {
  return text(value) && !value.includes("\\") && value.split("/").every((part) => part && part !== "." && part !== "..");
}

export function validateDerivationPolicy(config, layout) {
  const template = config?.messages?.failure_detail;
  if (typeof template !== "string" || !template.includes("{code}") || !template.includes("{detail}")) throw new Error("config_invalid");
  const requireSetting = (valid, key) => {
    if (!valid) throw new Error(diagnostic(template, "config_invalid", key));
  };
  const paths = layout?.paths;
  requireSetting(paths && [paths.index, paths.routing, paths.authoring, paths.enumDirectory, paths.enumRegister, paths.enumFiles?.definition,
    paths.contract, paths.valueSource, config?.corpus_inputs?.rulings].every(relativeFile), "corpus_layout.paths");
  requireSetting(![paths.contract, paths.valueDirectory, paths.identity, ...paths.cards.map((name) => `${name}.md`)].includes(paths.valueSource), "corpus_layout.paths.valueSource");
  requireSetting(text(layout.annotations?.id) && text(layout.annotations.plane) && layout.annotations.id !== layout.annotations.plane, "corpus_layout.annotations");
  requireSetting(text(config.corpus_inputs.numeric_name_pattern), "corpus_inputs.numeric_name_pattern");
  requireSetting(count(config.traversal?.reference_hops), "traversal.reference_hops");
  requireSetting(count(config.traversal?.item_member_depth), "traversal.item_member_depth");
  requireSetting(count(config.forms?.minimum_meanings) && config.forms.minimum_meanings > 0, "forms.minimum_meanings");
  requireSetting(count(config.handover_evidence_minimum), "handover_evidence_minimum");
  requireSetting(count(config.explicit_gap_examples), "explicit_gap_examples");
  for (const [key, roles] of Object.entries({ flags: ["mode", "corpus", "sources", "rulings", "out"], modes: ["report", "dump", "build", "check"] })) {
    const table = config.cli?.[key];
    const names = roles.map((role) => table?.[role]);
    requireSetting(table && Object.keys(table).length === roles.length && names.every(text) && new Set(names).size === roles.length, `cli.${key}`);
  }
  requireSetting(text(config.addresses?.array_marker) && text(config.addresses.member_separator), "addresses");
  requireSetting(text(config.attribution?.ruling_prefix), "attribution.ruling_prefix");
  const forms = config?.forms;
  const evidence = forms?.evidence;
  requireSetting(count(evidence?.max_length) && evidence.max_length > 0, "forms.evidence.max_length");
  requireSetting(typeof evidence.suffix === "string" && evidence.suffix.length <= evidence.max_length, "forms.evidence.suffix");
  requireSetting(text(forms.signal_pattern), "forms.signal_pattern");
  requireSetting(Array.isArray(forms.named) && forms.named.every((form) =>
    text(form?.name) && text(form.text_pattern) && (form.leaf_pattern === undefined || text(form.leaf_pattern))
  ), "forms.named");
  requireSetting(text(forms.binary_root?.named) && text(forms.binary_root.evidence), "forms.binary_root");
  requireSetting(text(forms.time_zone?.member) && names(forms.time_zone.qualifies) &&
    text(forms.time_zone.excluded_evidence_pattern), "forms.time_zone");
  requireSetting(count(config.minimum_ruling_reason_length) && config.minimum_ruling_reason_length > 0, "minimum_ruling_reason_length");
  requireSetting(count(config.array_cardinality_evidence_limit) && config.array_cardinality_evidence_limit > 0, "array_cardinality_evidence_limit");
  requireSetting(count(config.failure_samples?.report), "failure_samples.report");
  requireSetting(count(config.failure_samples?.detail), "failure_samples.detail");
  requireSetting(names(config.pagination?.next_token_members), "pagination.next_token_members");
  const offset = config.pagination.offset;
  requireSetting(text(offset?.top) && text(offset.skip) && offset.top !== offset.skip, "pagination.offset");
}
