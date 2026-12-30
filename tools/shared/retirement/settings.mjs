import path from "node:path";

const layoutFile = new URL("../corpus-layout/config.json", import.meta.url);

export function retirementSettings(file, readJson, config = readJson(file), layoutPaths) {
  const rules = config.retirement_config === undefined
    ? config.retirement
    : readJson(path.resolve(path.dirname(file), config.retirement_config)).retirement;
  if (rules.absent_roles === undefined) return rules;
  const paths = layoutPaths ?? readJson(layoutFile).paths;
  const { absent_roles, statement, ...marker } = rules;
  const { card_index, ...section } = statement;
  return {
    ...marker,
    absent_files: absent_roles.map((role) => paths[role]),
    statement: { ...section, card: paths.cards[card_index] },
    value_source: paths.valueSource,
  };
}

export function deprecationSettings(file, readJson, config = readJson(file)) {
  const source = config.retirement_config === undefined
    ? config
    : readJson(path.resolve(path.dirname(file), config.retirement_config));
  return { ...source.deprecation, date: source.retirement.date };
}
