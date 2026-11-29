const separatorCell = /^:?-{3,}:?$/;

const cellsOf = (content) =>
  content
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

const isSeparator = (row) => row.cells.every((cell) => separatorCell.test(cell));

export function readTable(text) {
  const [header, ...rest] = text
    .split("\n")
    .flatMap((content, position) => (content.trimStart().startsWith("|") ? [{ line: position + 1, cells: cellsOf(content) }] : []));
  return { header: header?.cells, rows: rest.filter((row) => !isSeparator(row)) };
}
