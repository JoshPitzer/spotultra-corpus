import { readFileSync } from "node:fs";
import path from "node:path";
import { loadConfig } from "../config.mjs";
import { contains, joined, tokens } from "../text/tokens.mjs";
import { locator } from "./locator.mjs";

export function loadSpec(root, relative, patterns, annotation, policy = loadConfig().locator_policy) {
  const document = JSON.parse(readFileSync(path.join(root, relative), "utf8"));
  const strings = [];
  const keys = [];
  collect(document, [], strings, { patterns, annotation, keys, policy, identifier: new RegExp(policy.identifier) });
  const texts = [...strings.map((entry) => entry.text), ...keys];
  return { path: relative, policy, document, strings, texts, all: joined(texts.map((text) => text.trim())) };
}

function collect(value, trail, out, options) {
  if (typeof value === "string") {
    out.push({ trail, locator: locator(trail, options.policy, options.identifier), text: joined(tokens(value, options.patterns)) });
    return;
  }
  if (Array.isArray(value)) value.forEach((item, index) => collect(item, [...trail, index], out, options));
  else if (value && typeof value === "object") {
    Object.entries(value)
      .filter(([key]) => !key.startsWith(options.annotation) && key !== options.policy.annotations.id && key !== options.policy.annotations.plane)
      .forEach(([key, item]) => {
        options.keys.push(joined(tokens(key, options.patterns)));
        collect(item, [...trail, key], out, options);
      });
  }
}

export function operationTrail(spec, id, plane) {
  for (const [route, item] of Object.entries(spec.document[spec.policy.paths] ?? {})) {
    for (const [method, operation] of Object.entries(item ?? {})) {
      if (operation?.[spec.policy.annotations.id] === id && operation?.[spec.policy.annotations.plane] === plane) return [spec.policy.paths, route, method];
    }
  }
  return null;
}

export function findInSpec(spec, parts, own, exact = spec.policy.full_coverage) {
  const size = parts.flat().length;
  const matches = spec.strings
    .filter((entry) => parts.every((part) => contains(entry.text, part)))
    .map((entry) => ({ entry, coverage: size / entry.text.trim().split(" ").length }));
  const order = (match) => [match.coverage >= exact ? 0 : 1, rank(match.entry, own, spec.policy), -match.coverage];
  return matches.sort((a, b) => compare(order(a), order(b)))[0]?.entry.locator ?? null;
}

function compare(left, right) {
  const index = left.findIndex((value, position) => value !== right[position]);
  return index < 0 ? 0 : left[index] - right[index];
}

export function locateInSpec(spec, whole, pieces, own, exact) {
  const single = findInSpec(spec, whole, own, exact);
  if (single) return [single];
  if (pieces.length < 2) return null;
  const located = pieces.map((piece) => findInSpec(spec, piece, own, exact));
  return located.every(Boolean) ? [...new Set(located)] : null;
}

export function stringAt(spec, locatorText) {
  return spec.strings.find((entry) => entry.locator === locatorText) ?? null;
}

function rank(entry, own, policy) {
  if (own && own.every((key, index) => entry.trail[index] === key)) return policy.preference.indexOf("own");
  return policy.preference.indexOf(entry.trail[0] === policy.paths ? "paths" : "other");
}
