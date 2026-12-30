const delimiter = "---";
const fieldLine = /^([A-Za-z_][A-Za-z0-9_]*): (.*)$/;

export function parseFrontMatter(text) {
  const lines = text.split("\n");
  if (lines[0] !== delimiter) return undefined;
  const end = lines.indexOf(delimiter, 1);
  if (end < 0) return undefined;
  const fields = {};
  for (const line of lines.slice(1, end)) {
    const match = fieldLine.exec(line);
    if (match === null || Object.hasOwn(fields, match[1])) return undefined;
    fields[match[1]] = match[2];
  }
  return fields;
}
