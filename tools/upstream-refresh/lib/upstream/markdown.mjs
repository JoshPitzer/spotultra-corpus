const SEPARATOR = /^:?-{3,}:?$/;

export function frontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return { fields: {}, body: text };
  const fields = {};
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z_][\w.]*):\s?(.*)$/);
    if (pair) fields[pair[1]] = pair[2].trim();
  }
  return { fields, body: text.slice(match[0].length) };
}

export function sections(body, level) {
  const marker = `${"#".repeat(level)} `;
  const result = new Map();
  let current = null;
  for (const line of body.split("\n")) {
    if (line.startsWith(marker)) {
      current = line.slice(marker.length).trim();
      result.set(current, []);
    } else if (current !== null) {
      result.get(current).push(line);
    }
  }
  return new Map([...result].map(([name, lines]) => [name, lines.join("\n")]));
}

function cells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => plain(cell));
}

export function plain(text) {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/[`*]/g, "")
    .trim();
}

export function firstTable(text) {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => line.trim().startsWith("|"));
  if (start < 0) return [];
  const rows = [];
  for (const line of lines.slice(start)) {
    if (!line.trim().startsWith("|")) break;
    rows.push(cells(line));
  }
  const [header, , ...data] = rows;
  return data.filter((row) => !row.every((cell) => SEPARATOR.test(cell))).map((row) => Object.fromEntries(header.map((name, index) => [name, row[index] ?? ""])));
}

export function codeBlocks(body, language) {
  const fence = new RegExp("```" + language + "\\n([\\s\\S]*?)```", "g");
  return [...body.matchAll(fence)].map((match) => match[1]);
}
