import { fail, readJson } from "./files.mjs";
import { CONFIG, MANIFEST_FILE } from "./settings.mjs";

let manifest;
let kindByShape;
const roleLabels = new Map();

export function loadPublishedFormat() {
  manifest = readJson(MANIFEST_FILE);
  kindByShape = new Map(Object.entries(manifest.objects?.record?.by ?? {}).map(([label, shape]) => [shape, label]));
  roleLabels.clear();
  return manifest;
}

export function recordKind(shape) {
  if (!manifest) loadPublishedFormat();
  return kindByShape.get(shape);
}

function resolveLabels(vocabulary) {
  const allowed = manifest.vocabularies?.[vocabulary];
  const mapping = CONFIG.published_roles[vocabulary];
  const invalid = (role) => fail("manifest_invalid", { vocabulary, role });
  if (!Array.isArray(allowed) || !allowed.length || new Set(allowed).size !== allowed.length) invalid("vocabulary");
  if (!mapping) {
    if (allowed.length !== 1) invalid("single_label");
    return new Map([[undefined, allowed[0]]]);
  }
  const labels = new Map();
  for (const [role, rule] of Object.entries(mapping.roles)) {
    let label = rule;
    if (typeof rule === "object" && rule !== null) {
      const selector = manifest.objects[mapping.selector]?.by ?? {};
      const candidates = allowed.filter((value) => selector[value] === rule.shape);
      label = rule.label ?? (candidates.length === 1 ? candidates[0] : undefined);
      if (!candidates.includes(label)) invalid(role);
    }
    if (!allowed.includes(label)) invalid(role);
    labels.set(role, label);
  }
  if (labels.size !== allowed.length || new Set(labels.values()).size !== labels.size) invalid("ambiguous_roles");
  return labels;
}

export function publishedLabel(vocabulary, role) {
  if (!manifest) loadPublishedFormat();
  if (!roleLabels.has(vocabulary)) roleLabels.set(vocabulary, resolveLabels(vocabulary));
  const labels = roleLabels.get(vocabulary);
  if (!labels.has(role)) fail("manifest_invalid", { vocabulary, role });
  return labels.get(role);
}

export const rulingBasis = (id) => CONFIG.attribution.ruling_prefix + id;
export const isRulingBasis = (value) => value.startsWith(CONFIG.attribution.ruling_prefix);
