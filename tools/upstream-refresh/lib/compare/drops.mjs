export function operationDrops(previous, upstreamBySource, share) {
  return [...upstreamBySource.entries()].flatMap(([source, byKey]) => {
    const before = Object.keys(previous?.sources?.[source]?.operations ?? {}).length;
    const now = byKey.size;
    return before > 0 && (before - now) / before > share ? [{ source, previous: before, current: now }] : [];
  });
}
