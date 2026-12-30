import { isCalendarDate } from "../../../shared/calendar-date.mjs";

export function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

export function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function matches(value, pattern) {
  return typeof value === "string" && new RegExp(pattern).test(value);
}

export function isTimestamp(value, patterns) {
  return matches(value, patterns.timestamp) && isCalendarDate(value.slice(0, 10), patterns.date) && !Number.isNaN(Date.parse(value));
}

export function missingKeys(value, keys) {
  if (!isObject(value)) return keys;
  return keys.filter((key) => !isText(value[key]));
}
