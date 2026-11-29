import { endOfDestination, linkLabelBounds } from "../../corpus/markdown-links.mjs";
import { checkNames } from "../../diagnostics.mjs";
import { scanContent } from "../../corpus/scan.mjs";
import { diagnostic } from "../failure.mjs";

export const citationsCheck = { name: checkNames.citations, run };

function* repositoryPaths(text, pattern) {
  let labelBounds;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const groups = match.groups;
    const local = groups.quoted ?? groups.angle ?? groups.destination ?? groups.local;
    if (local !== undefined) yield local;
    else {
      if (groups.externalBare !== undefined) labelBounds ??= linkLabelBounds(text);
      pattern.lastIndex = endOfDestination(text, pattern.lastIndex, groups, groups.externalBare === undefined ? undefined : labelBounds);
    }
  }
}

function run(corpus) {
  const pattern = new RegExp(corpus.config.citation_pattern, "g");
  return scanContent(corpus, (text) => repositoryPaths(text, pattern))
    .filter(({ value }) => corpus.typeInRepository(value) === undefined)
    .map(({ file, value }) => diagnostic("citation_missing", file, { value }));
}
