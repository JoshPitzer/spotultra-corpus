import { htmlToText } from "./html.mjs";

export async function fetchPages(urls, fetcher, config) {
  const pages = {};
  const missing = [];
  const queue = [...urls];
  const worker = async () => {
    for (let url = queue.shift(); url !== undefined; url = queue.shift()) {
      const text = await fetchOne(url, fetcher, config);
      if (text) pages[url] = text;
      else missing.push(url);
    }
  };
  await Promise.all(Array.from({ length: config.fetch.concurrency }, worker));
  return { pages, missing: missing.sort() };
}

async function fetchOne(url, fetcher, config) {
  try {
    const response = await fetcher(url, { headers: { [config.fetch.agent_header]: config.fetch.user_agent }, signal: AbortSignal.timeout(config.fetch.timeout_ms) });
    if (!response.ok) return null;
    const text = htmlToText(await response.text(), config.html);
    return text || null;
  } catch {
    return null;
  }
}
