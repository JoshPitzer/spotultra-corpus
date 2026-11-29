import { byCodeUnit } from "../order.mjs";

function extendsBase(definition, file, base, resolver) {
  return (definition.allOf ?? []).some((part) => resolver.tryResolve(part, file)?.node === base);
}

export function subtypesOf(base, files, resolver, rules) {
  const found = new Map();
  for (const file of [...new Set(files)]) {
    const definitions = resolver.load(file).definitions ?? {};
    for (const name of Object.keys(definitions).sort(byCodeUnit)) {
      const definition = definitions[name];
      if (found.has(definition) || !extendsBase(definition, file, base, resolver)) continue;
      found.set(definition, { value: definition[rules.discriminatorValue] ?? name.split(".").pop(), node: definition, file });
    }
  }
  return [...found.values()].sort((left, right) => byCodeUnit(left.value, right.value));
}
