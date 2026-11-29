import { transport } from "../config/policy.mjs";
import { messages, format } from "../config/text.mjs";
import { sourceKinds } from "../config/policy.mjs";
import { existsSync, renameSync, rmSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { sha256 } from "../digest.mjs";
import { writeJson, writeText } from "../files.mjs";
import { pageFile, replacedDirectory, sourceDirectory, stagingDirectory, tocFile } from "../cache/layout.mjs";
import { pageUrl, tocPages } from "../cache/toc.mjs";
import { learnPageKind } from "../upstream/learn.mjs";
import { download } from "./http.mjs";

function parseToc(text, url) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(format(messages.fetchLearn.invalidToc, url, error.message));
  }
}

async function downloadInto(staging, source, format, settings) {
  const toc = parseToc(await download(source.toc, transport.accept.toc, settings), source.toc);
  const hrefs = tocPages(toc, source.pageBase);
  writeJson(tocFile(staging), toc);
  const pages = {};
  for (const href of hrefs) {
    const text = await download(pageUrl(href, source.pageBase), transport.accept.page, settings);
    learnPageKind(text, href, format);
    writeText(pageFile(staging, href), text);
    pages[href] = sha256(text);
    await delay(source.requestIntervalMs);
  }
  return pages;
}

function replaceDirectory(staging, target, replaced) {
  rmSync(replaced, { recursive: true, force: true });
  if (existsSync(target)) renameSync(target, replaced);
  renameSync(staging, target);
  rmSync(replaced, { recursive: true, force: true });
}

export async function fetchLearn(source, cache, today, config) {
  const staging = stagingDirectory(cache, source.id);
  rmSync(staging, { recursive: true, force: true });
  try {
    const pages = await downloadInto(staging, source, config.formats[source.format], config.fetch);
    replaceDirectory(staging, sourceDirectory(cache, source.id), replacedDirectory(cache, source.id));
    return { kind: sourceKinds.learn, toc: source.toc, retrieved: today, pages };
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}
