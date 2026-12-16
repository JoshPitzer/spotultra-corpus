const record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const text = (value) => typeof value === "string" && value.trim().length > 0;
const slot = ({ location, name }) => location + ":" + (location === "header" ? name.toLowerCase() : name);

function member(contract, condition) {
  const section = condition.location === "query" ? contract.query_parameters : contract.header_parameters;
  return Array.isArray(section?.members) && section.members.find((item) => text(item?.name) &&
    slot({ location: condition.location, name: item.name }) === slot(condition));
}

function validCondition(contract, condition) {
  if (!record(condition) || !["query", "header"].includes(condition.location) || !text(condition.name)) return false;
  const input = member(contract, condition);
  if (condition.operator === "equals") {
    return Object.keys(condition).length === 4 && text(condition.value) && input?.fixed_value === condition.value;
  }
  if (Object.keys(condition).length !== 3) return false;
  if (condition.operator === "present") return input?.required === true;
  return condition.operator === "absent" && !input?.required && input?.fixed_value === undefined;
}

export function validSelector(contract, flags) {
  const { selector } = contract;
  if (!record(selector)) return false;
  if (Array.isArray(selector.conditions)) {
    const conditions = selector.conditions;
    return Object.keys(selector).length === 1 && conditions.every((condition) => validCondition(contract, condition)) &&
      new Set(conditions.map(slot)).size === conditions.length;
  }
  if (Object.keys(selector).length !== 2 || !flags.includes(selector.flag)) return false;
  const input = member(contract, { location: "query", name: selector.flag });
  if (selector.value === null) return !input || (input.type === "boolean" && input.required === false);
  return ["false", "true"].includes(selector.value) && input?.required === true && input.type === "boolean";
}

function excludes(left, right) {
  return left.selector.conditions.some((condition) => {
    const other = right.selector.conditions.find((candidate) => slot(candidate) === slot(condition));
    // A request cannot supply a query or header outside the other operation's contract.
    if (!other) return condition.operator !== "absent" && !member(right, condition);
    if (condition.operator === "absent" || other.operator === "absent") return condition.operator !== other.operator;
    return condition.operator === "equals" && other.operator === "equals" && condition.value !== other.value;
  });
}

// Call only after checking both declarations against their own contracts.
export function distinctSelectors(left, right, conditional) {
  if (left.plane !== right.plane || !left.selector || !right.selector) return false;
  if (left.selector.flag || right.selector.flag) {
    return left.selector.flag === right.selector.flag && left.selector.value !== right.selector.value;
  }
  if (conditional) return excludes(left, right) || excludes(right, left);
  return left.selector.conditions.some((a) => a.location === "query" && a.operator === "equals" &&
    right.selector.conditions.some((b) => slot(a) === slot(b) && b.operator === "equals" && a.value !== b.value));
}

export function sourceRoutes(document, keys) {
  const routes = new Map();
  for (const item of Object.values(document?.paths ?? {})) {
    for (const [method, operation] of Object.entries(item ?? {})) {
      if (!record(operation) || !text(operation[keys.id]) || !text(operation[keys.plane])) continue;
      const key = operation[keys.plane] + "/" + operation[keys.id];
      const full = operation[keys.fullPath];
      const route = { method: method.toUpperCase(), path: text(full) ? full.split("?")[0] : undefined };
      routes.set(key, routes.has(key) ? null : route);
    }
  }
  return routes;
}
