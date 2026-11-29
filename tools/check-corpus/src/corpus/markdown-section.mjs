export function firstParagraph(text, heading) {
  const lines = text.split("\n");
  const start = lines.indexOf(heading);
  if (start < 0) return undefined;
  const rest = lines.slice(start + 1);
  const first = rest.findIndex((line) => line.trim() !== "");
  if (first < 0 || rest[first].startsWith("#")) return undefined;
  const end = rest.findIndex((line, position) => position > first && (line.trim() === "" || line.startsWith("#")));
  return rest.slice(first, end < 0 ? rest.length : end).join("\n");
}
