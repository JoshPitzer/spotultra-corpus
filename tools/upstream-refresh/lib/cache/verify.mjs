import { messages, format } from "../config/text.mjs";
import { display, sourceKinds } from "../config/policy.mjs";
import { existsSync } from "node:fs";
import { sha256 } from "../digest.mjs";
import { readJson, readText } from "../files.mjs";
import { byCodeUnit } from "../order.mjs";
import { checkoutProblems, gitState } from "./git.mjs";
import { pageFile, sourceDirectory, tocFile } from "./layout.mjs";
import { requireSource } from "./manifest.mjs";
import { tocPages } from "./toc.mjs";

function verifyGit(cache, source, recorded, settings) {
  const directory = sourceDirectory(cache, source.id);
  if (!existsSync(directory)) throw new Error(format(messages.cacheVerify.missingCheckout, source.id, cache));
  const current = gitState(source, directory, recorded.ref, settings.gitTimeoutMs);
  if (current.commit !== recorded.commit) {
    throw new Error(format(messages.cacheVerify.wrongCommit, source.id, cache, current.commit, recorded.commit));
  }
  const problems = checkoutProblems(source, directory, settings.gitTimeoutMs);
  if (recorded.repository !== source.repository) problems.unshift(format(messages.cacheVerify.wrongRepository, recorded.repository, source.repository));
  if (problems.length) throw new Error(format(messages.cacheVerify.invalidCheckout, source.id, cache, problems.join("; "), directory));
  return recorded;
}

function listed(names) {
  return `${names.slice(0, display.cachePaths).join(", ")}${names.length > display.cachePaths ? format(messages.display.more, names.length - display.cachePaths) : ""}`;
}

function verifyLearn(cache, source, recorded) {
  const directory = sourceDirectory(cache, source.id);
  if (recorded.toc !== source.toc) throw new Error(format(messages.cacheVerify.wrongToc, source.id, recorded.toc, source.toc));
  const hrefs = tocPages(readJson(tocFile(directory)), source.pageBase);
  const recordedPages = Object.keys(recorded.pages ?? {}).sort(byCodeUnit);
  if (JSON.stringify(hrefs) !== JSON.stringify(recordedPages)) {
    const unrecorded = hrefs.filter((href) => !(href in recorded.pages));
    const unlisted = recordedPages.filter((href) => !hrefs.includes(href));
    throw new Error(format(messages.cacheVerify.wrongPages, source.id, cache, listed(unrecorded) || messages.display.none, listed(unlisted) || messages.display.none));
  }
  const altered = hrefs.filter((href) => {
    const file = pageFile(directory, href);
    return !existsSync(file) || sha256(readText(file)) !== recorded.pages[href];
  });
  if (altered.length) throw new Error(format(messages.cacheVerify.alteredPages, altered.length, source.id, cache, listed(altered)));
  return recorded;
}

export function verifiedState(cache, source, settings) {
  const recorded = requireSource(cache, source.id);
  if (recorded.kind !== source.kind) throw new Error(format(messages.cacheVerify.wrongKind, cache, source.id, recorded.kind, source.kind));
  return source.kind === sourceKinds.git ? verifyGit(cache, source, recorded, settings) : verifyLearn(cache, source, recorded);
}
