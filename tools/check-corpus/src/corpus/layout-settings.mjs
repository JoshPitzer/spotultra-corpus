import { escapePattern } from "./operation-reference.mjs";

const headersByFile = (roles, paths) =>
  Object.fromEntries(Object.entries(roles).map(([role, header]) => [paths[role], header]));

export function applyCorpusLayout(config, { planes, paths, frontMatter, annotations }, rulesFiles) {
  config.planes = planes;
  const { root, operation, sources } = config;
  root.index = paths.index;
  root.files = [paths.index, ...rulesFiles];
  root.headers = {};
  operation.contract = paths.contract;
  operation.value_directory = paths.valueDirectory;
  operation.execution_identity = paths.identity;
  operation.files = operation.file_roles.map((role) => paths[role]);
  operation.enum_ref_files = operation.enum_ref_roles.map((role) => paths[role]);
  operation.headers = headersByFile(operation.header_roles, paths);
  operation.cards = paths.cards;
  const { cardIndex, keys } = frontMatter.optional;
  Object.assign(operation.front_matter, { keys: frontMatter.keys, optional: { card: paths.cards[cardIndex], keys } });
  Object.assign(config.enum, paths.enumFiles, {
    directory: paths.enumDirectory, register: paths.enumRegister,
    headers: headersByFile(config.enum.header_roles, paths.enumFiles),
  });
  Object.assign(config.items, { directory: paths.itemDirectory, index: paths.itemIndex, definitions: paths.itemDefinitions, definition: paths.itemDefinition, evidence: paths.itemEvidence, part_directory: paths.itemParts });
  operation.value_source = paths.valueSource;
  sources.prefix = paths.authoring + "/";
  sources.id_key = annotations.id;
  sources.plane_key = annotations.plane;
  config.service_refusals.value_source = paths.valueSource;
  const pointers = config.principal_pointers;
  pointers.value_source = paths.valueSource;
  pointers.summary.card = paths.cards[pointers.summary.card_index];
  pointers.choice.card = paths.cards[pointers.choice.card_index];
  const roots = [...new Set([...config.citation_roots, sources.prefix])].sort((left, right) => right.length - left.length);
  const prefix = `(?:${roots.map(escapePattern).join("|")})`;
  const delimited = `${prefix}(?:${config.citation_delimited_suffix})?`;
  const external = `(?:${config.citation_uri_scheme}:|//)`;
  config.citation_pattern = [
    `(?<externalAngle><${external})`,
    String.raw`(?<externalInline>\]\(\s*${external})`,
    "(?<externalBare>//)",
    String.raw`(?<quote>["'\x60])(?<quoted>${delimited})\k<quote>`,
    `<(?<angle>${delimited})>`,
    String.raw`\((?<destination>${delimited})\)`,
    `(?<local>${prefix}(?:${config.citation_suffix})?)`,
  ].join("|");
}
