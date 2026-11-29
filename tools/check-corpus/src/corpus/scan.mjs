export function scanContent(corpus, valuesIn) {
  return corpus.tree.files().flatMap((file) => {
    const counts = new Map();
    for (const value of valuesIn(corpus.text(file))) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return [...counts].map(([value, count]) => ({ file, value, count }));
  });
}
