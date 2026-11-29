import { messages, format } from "../config/text.mjs";
import { byCodeUnit } from "../order.mjs";

const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:/;

function hrefProblem(href) {
  if (typeof href !== "string" || href === "") return messages.cacheToc.emptyHref;
  if (SCHEME.test(href) || href.startsWith("//")) return messages.cacheToc.externalHref;
  if (href.startsWith("/")) return messages.cacheToc.absoluteHref;
  if (/[\\?#]/.test(href)) return messages.cacheToc.invalidHrefParts;
  if (href.split("/").some((segment) => segment === "" || segment === "." || segment === "..")) return messages.cacheToc.invalidHrefSegment;
  return null;
}

export function pageUrl(href, pageBase) {
  const problem = hrefProblem(href);
  if (problem) throw new Error(format(messages.cacheToc.invalidHref, JSON.stringify(href), problem));
  const url = new URL(href, pageBase).href;
  if (!url.startsWith(pageBase)) throw new Error(format(messages.cacheToc.outsideBase, JSON.stringify(href), url, pageBase));
  return url;
}

export function tocPages(toc, pageBase) {
  if (!Array.isArray(toc?.items)) throw new Error(messages.cacheToc.missingItems);
  const pages = [];
  const walk = (items) => {
    for (const item of items) {
      if (item.children) walk(item.children);
      else if (item.href && item.href !== "./") pages.push(item.href);
    }
  };
  walk(toc.items);
  const unique = [...new Set(pages)].sort(byCodeUnit);
  for (const href of unique) pageUrl(href, pageBase);
  return unique;
}
