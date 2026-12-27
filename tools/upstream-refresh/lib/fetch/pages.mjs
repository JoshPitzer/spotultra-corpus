import { setTimeout as delay } from "node:timers/promises";
import { pages as policy, transport } from "../config/policy.mjs";
import { messages, format } from "../config/text.mjs";
import { sha256 } from "../digest.mjs";
import { download } from "./http.mjs";

function compared(text, reading, url) {
  if (reading.drop === undefined) return text;
  if (!reading.drop.test(text)) throw new Error(format(messages.fetchPages.unexpectedForm, url));
  return text.replace(reading.drop, "");
}

async function readPage(url, readings, settings) {
  const reading = readings.find((candidate) => candidate.match.test(url));
  if (reading === undefined || reading.byHand) return { byHand: true };
  const address = reading.address === undefined ? url : url.replace(reading.match, reading.address);
  try {
    return { digest: sha256(compared(await download(address, reading.accept ?? transport.accept.any, settings), reading, url)) };
  } catch (error) {
    return policy.missingStatuses.includes(error.status) ? { missing: error.status } : { unread: error.message };
  }
}

export async function fetchPages(listed, today, { pages, fetch: settings }) {
  const read = {};
  for (const { url } of listed) {
    read[url] = await readPage(url, pages.readings, settings);
    if (!read[url].byHand) await delay(pages.requestIntervalMs);
  }
  return { retrieved: today, pages: read };
}
