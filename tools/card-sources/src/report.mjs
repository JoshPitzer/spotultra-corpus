export function summarize(operations, passages, sources, detail, config) {
  const report = {
    operations,
    sources: { documentation: Boolean(sources.documentation), reference: Boolean(sources.reference) },
    passages: passages.length,
    actions: tally(passages, ["action"]),
    tally: tally(passages, config.report_dimensions),
  };
  return detail ? { ...report, detail: passages.filter((passage) => passage.action !== config.vocabulary.action.none).map(describe) } : report;
}

function key(passage, dimension) {
  if (dimension === "attribution") return passage.attribution.kind;
  if (dimension === "source") return passage.verdict.source;
  return passage[dimension];
}

function tally(passages, names) {
  const counts = new Map();
  for (const passage of passages) {
    const values = names.map((name) => key(passage, name));
    const id = JSON.stringify(values);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([id, count]) => ({ ...Object.fromEntries(names.map((name, index) => [name, JSON.parse(id)[index]])), count }));
}

function describe(passage) {
  return {
    file: passage.file,
    line: passage.line,
    entry: passage.entry,
    kind: passage.kind,
    action: passage.action,
    attribution: passage.attribution.target,
    source: passage.verdict.source,
    spec: passage.verdict.spec,
    locators: passage.verdict.locators,
    document: passage.verdict.document,
    text: passage.text,
  };
}
