import { aspects, errorAspect } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";

function unmarked(entry) {
  return entry.replace(/!$/, "");
}

function setDifference(aspect, corpus, upstream) {
  const corpusSet = new Set(corpus);
  const upstreamSet = new Set(upstream);
  const added = upstream.filter((entry) => !corpusSet.has(entry));
  const removed = corpus.filter((entry) => !upstreamSet.has(entry));
  return added.length || removed.length ? [{ aspect, added, removed }] : [];
}

function responseGroup(status, settings) {
  return Number(status) >= settings.errorStatus ? errorAspect : aspects.responses;
}

function responseDifferences(corpus, upstream, settings) {
  const groups = [aspects.responses, errorAspect].flatMap((group) => {
    const select = (responses) => Object.keys(responses).filter((status) => responseGroup(status, settings) === group).sort(byCodeUnit);
    return setDifference(group, select(corpus), select(upstream));
  });
  const shared = Object.keys(corpus).filter((status) => status in upstream).sort(byCodeUnit);
  const members = shared.flatMap((status) =>
    setDifference(`${responseGroup(status, settings)}.${status}`, corpus[status].map(unmarked), upstream[status].map(unmarked)),
  );
  return [...groups, ...members];
}

function subtypeDifferences(corpus, upstream, settings) {
  const left = corpus.signature.subtypes;
  const right = upstream.signature.subtypes;
  if (!left || !right) return [];
  const shared = Object.keys(corpus.signature.responses).filter((status) => status in upstream.signature.responses).sort(byCodeUnit);
  const responses = shared.flatMap((status) =>
    setDifference(`${responseGroup(status, settings)}.${status}.${aspects.subtypes}`, (left.responses[status] ?? []).map(unmarked), (right.responses[status] ?? []).map(unmarked)),
  );
  return [...setDifference(`${aspects.body}.${aspects.subtypes}`, left.body, right.body), ...responses];
}

function noticeOf(record) {
  return record.lifecycle.notice?.statement ?? null;
}

export function isErrorDifference(difference) {
  return difference.aspect.split(".")[0] === errorAspect;
}

const ASPECTS = {
  [aspects.method]: (corpus, upstream) => (corpus.method === upstream.method ? [] : [{ aspect: aspects.method, corpus: corpus.method, upstream: upstream.method }]),
  [aspects.parameters]: (corpus, upstream) => setDifference(aspects.parameters, corpus.signature.parameters, upstream.signature.parameters),
  [aspects.body]: (corpus, upstream) => setDifference(aspects.body, corpus.signature.body, upstream.signature.body),
  [aspects.responses]: (corpus, upstream, settings) => responseDifferences(corpus.signature.responses, upstream.signature.responses, settings),
  [aspects.subtypes]: subtypeDifferences,
  [aspects.longRunning]: (corpus, upstream) =>
    upstream.signature.longRunning === null || corpus.signature.longRunning === upstream.signature.longRunning
      ? []
      : [{ aspect: aspects.longRunning, corpus: corpus.signature.longRunning, upstream: upstream.signature.longRunning }],
  [aspects.preview]: (corpus, upstream) =>
    corpus.lifecycle.preview === upstream.lifecycle.preview ? [] : [{ aspect: aspects.preview, corpus: corpus.lifecycle.preview, upstream: upstream.lifecycle.preview }],
  [aspects.notice]: (corpus, upstream) => (noticeOf(corpus) === noticeOf(upstream) ? [] : [{ aspect: aspects.notice, corpus: noticeOf(corpus), upstream: noticeOf(upstream) }]),
};

export function differences(corpus, upstream, aspects, settings) {
  if (!upstream.signature) return [];
  return aspects.flatMap((aspect) => ASPECTS[aspect](corpus, upstream, settings));
}

export function differenceKey(difference) {
  return JSON.stringify(difference);
}
