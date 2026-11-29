import { pageFile, tocFile } from "../../cache/layout.mjs";
import { pageUrl, tocPages } from "../../cache/toc.mjs";
import { readJson, readText } from "../../files.mjs";
import { parseLearnPage } from "../learn.mjs";

export function loadLearn(source, state, directory, config) {
  const format = config.formats[source.format];
  return tocPages(readJson(tocFile(directory)), source.pageBase).flatMap((href) => {
    const record = parseLearnPage(readText(pageFile(directory, href)), href, config.lifecycle, format);
    if (!record) return [];
    const { evidence, ...rest } = record;
    return [{ ...rest, evidence: { ...evidence, url: pageUrl(href, source.pageBase), sha256: state.pages[href], retrieved: state.retrieved } }];
  });
}
