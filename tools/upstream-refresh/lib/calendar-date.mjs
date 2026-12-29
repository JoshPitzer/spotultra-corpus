import { argumentRules } from "./config/policy.mjs";

const DATE = new RegExp(argumentRules.date);

export function isCalendarDate(value) {
  const match = typeof value === "string" ? DATE.exec(value) : null;
  return Boolean(match) && new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))).toISOString().slice(0, 10) === value;
}
