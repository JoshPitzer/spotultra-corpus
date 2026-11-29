import { documentSyntax } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";

function isoDate(match) {
  const month = String(documentSyntax.months.indexOf(match[1]) + 1).padStart(2, "0");
  return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
}

function firstStatement(text, patterns) {
  const positions = patterns.map((pattern) => text.search(pattern)).filter((position) => position >= 0);
  return positions.length ? Math.min(...positions) : -1;
}

function statementAt(text, position, rules) {
  const excerpt = text.slice(position, position + rules.window);
  const date = excerpt.match(rules.date);
  const links = [...excerpt.matchAll(rules.link)].map((match) => match[1]);
  return {
    date: date ? isoDate(date) : null,
    statement: excerpt.replace(/\s+/g, " ").trim().slice(0, rules.statementLength),
    links: [...new Set(links)].sort(byCodeUnit),
  };
}

export function lifecycleOf({ text = "", deprecatedFlag = false, title = "" }, rules) {
  const preview = rules.preview.some((pattern) => pattern.test(text) || pattern.test(title));
  const position = firstStatement(text, rules.deprecation);
  const notice = firstStatement(text, rules.notice);
  if (position >= 0) return { deprecated: true, preview, ...statementAt(text, position, rules) };
  if (deprecatedFlag) return { deprecated: true, preview, ...(notice >= 0 ? statementAt(text, notice, rules) : { date: null, statement: documentSyntax.deprecatedFlagStatement, links: [] }) };
  if (notice >= 0) return { deprecated: false, preview, notice: statementAt(text, notice, rules) };
  return { deprecated: false, preview };
}

export function operationLifecycle(operation, rules) {
  return lifecycleOf(
    { text: `${operation.summary ?? ""}\n${operation.description ?? ""}`, deprecatedFlag: operation.deprecated === true, title: operation.operationId ?? "" },
    rules,
  );
}
