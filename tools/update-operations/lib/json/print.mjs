import output from "../output.json" with { type: "json" };
import { parseLayout } from "./layout.mjs";

const INTEGER_KEY = /^(0|[1-9][0-9]*)$/;
const RAW_NON_ASCII = /[\u0080-￿]/;
const ESCAPED_NON_ASCII = /(^|[^\\])(\\\\)*\\u(?!00[0-7])[0-9a-fA-F]{4}/;

function styleOf(text) {
  return { escape: !RAW_NON_ASCII.test(text) && ESCAPED_NON_ASCII.test(text) };
}

function encode(value, style) {
  const json = JSON.stringify(value);
  if (!style.escape || typeof value !== "string") return json;
  return json.replace(/[\u0080-￿]/g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`);
}

function scalar(value, layout, style) {
  if (value === undefined) return "null";
  if (layout?.raw !== undefined && Object.is(JSON.parse(layout.raw), value)) return layout.raw;
  return encode(value, style);
}

function keyOrder(value, layout) {
  const keys = Object.keys(value).filter((key) => value[key] !== undefined);
  if (!layout?.keys || !keys.some((key) => INTEGER_KEY.test(key))) return keys;
  const known = new Set(layout.keys);
  return keys.length === known.size && keys.every((key) => known.has(key)) ? [...known] : keys;
}

function print(value, layout, style, indent) {
  const inner = `${indent}${output.indent}`;
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    const items = value.map((item, index) => `${inner}${print(item, layout?.items?.[index], style, inner)}`);
    return `[\n${items.join(",\n")}\n${indent}]`;
  }
  if (value && typeof value === "object") {
    const keys = keyOrder(value, layout);
    if (!keys.length) return "{}";
    const members = keys.map((key) => `${inner}${encode(key, style)}: ${print(value[key], layout?.members?.get(key), style, inner)}`);
    return `{\n${members.join(",\n")}\n${indent}}`;
  }
  return scalar(value, layout, style);
}

export function printLike(value, text) {
  const layout = text === null ? undefined : parseLayout(text);
  return `${print(value, layout, styleOf(text ?? ""), "")}\n`;
}
