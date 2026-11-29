import { checkNames } from "../diagnostics.mjs";
import { scanContent } from "../corpus/scan.mjs";
import { diagnostic } from "./failure.mjs";

export const identifiersCheck = { name: checkNames.identifiers, run };

const lowerCase = (value) => value.toLowerCase();

const digitsOf = (value) => value.replaceAll("-", "");

function run(corpus) {
  const { pattern, hash_lengths: hashLengths, allowlist } = corpus.config.guid;
  const allowed = new Set(allowlist.map((guid) => digitsOf(lowerCase(guid))));
  const identifiers = new RegExp(pattern, "g");
  return scanContent(corpus, (text) => (text.match(identifiers) ?? []).map(lowerCase))
    .filter(({ value }) => !hashLengths.includes(value.length) && !allowed.has(digitsOf(value)))
    .map(({ file, value, count }) => diagnostic("guid_unlisted", file, { value, count }));
}
