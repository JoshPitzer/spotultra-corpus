import { pages as policy } from "../config/policy.mjs";

const { classes } = policy;

function classOf(state, before) {
  if (state === undefined || state.unread) return classes.unread;
  if (state.byHand) return classes.byHand;
  if (state.missing) return classes.missing;
  if (before === undefined) return classes.new;
  if (before.digest === undefined) return classes.undated;
  return before.digest === state.digest ? classes.unchanged : classes.changed;
}

export function comparePages(listed, current, previous) {
  const entries = listed.map(({ url, items }) => {
    const state = current.pages[url];
    const detail = state?.unread ?? state?.missing;
    return { url, items, class: classOf(state, previous?.pages[url]), ...(detail === undefined ? {} : { detail }) };
  });
  const summary = Object.fromEntries(Object.values(classes).map((name) => [name, entries.filter((entry) => entry.class === name).length]));
  return { retrieved: current.retrieved, previous: previous?.retrieved ?? null, summary, entries };
}
