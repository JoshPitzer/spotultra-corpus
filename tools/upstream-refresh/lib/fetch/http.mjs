import { messages, format } from "../config/text.mjs";
import { transport } from "../config/policy.mjs";
import { setTimeout as delay } from "node:timers/promises";
import { readJson } from "../files.mjs";

const retry = readJson(new URL("../../http-retry.config.json", import.meta.url));

function retryableStatus(status) {
  return retry.statuses.includes(status) || status >= retry.minimumStatus;
}

async function attempt(url, accept, settings) {
  try {
    const response = await fetch(url, { headers: { accept }, signal: AbortSignal.timeout(settings.requestTimeoutMs) });
    const text = await response.text();
    if (response.ok) return { text };
    return { retryable: retryableStatus(response.status), status: response.status, message: format(messages.fetchHttp.httpStatus, url, response.status) };
  } catch (error) {
    return { retryable: true, message: format(messages.fetchHttp.httpFailure, url, error.cause?.message ?? error.message) };
  }
}

export async function download(url, accept, settings) {
  for (let count = 1; ; count += 1) {
    const outcome = await attempt(url, accept, settings);
    if (outcome.text !== undefined) return outcome.text;
    if (!outcome.retryable || count >= settings.retries) {
      throw Object.assign(new Error(format(messages.fetchHttp.attempts, outcome.message, count, settings.retries)), { status: outcome.status });
    }
    await delay(settings.backoffMs * transport.backoffFactor ** count);
  }
}
