import { messages, format } from "../config/text.mjs";
import { layout } from "../config/policy.mjs";
import path from "node:path";

export function sourceDirectory(cache, id) {
  return path.join(cache, id);
}

export function stagingDirectory(cache, id) {
  return path.join(cache, `.${id}${layout.partial}`);
}

export function replacedDirectory(cache, id) {
  return path.join(cache, `.${id}${layout.replaced}`);
}

export function manifestFile(cache) {
  return path.join(cache, layout.manifest);
}

export function tocFile(directory) {
  return path.join(directory, layout.toc);
}

export function pageFile(directory, href) {
  const pages = path.resolve(directory, layout.pages);
  const file = path.resolve(pages, `${href}${layout.pageExtension}`);
  if (!file.startsWith(`${pages}${path.sep}`)) throw new Error(format(messages.cacheLayout.pageOutside, href, pages));
  return file;
}
