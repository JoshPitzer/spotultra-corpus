export function authoringParts(specPath, corpus) {
  const prefix = `${corpus.authoring}/`;
  if (typeof specPath !== "string" || !specPath.startsWith(prefix)) return null;
  return new RegExp(corpus.authoringFile).exec(specPath.slice(prefix.length))?.groups ?? null;
}
