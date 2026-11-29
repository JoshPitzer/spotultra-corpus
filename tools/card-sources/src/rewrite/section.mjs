import { scanCard } from "../passages/units.mjs";

export function parseSections(card, config) {
  const { lines, bodyStart } = card;
  const { headings, units } = scanCard(lines, bodyStart, config);
  const sections = headings.filter(({ marker }) => marker === config.markdown.section);
  const subsections = new Map(headings.filter(({ marker }) => marker === config.markdown.subsection).map(({ index, title }) => [index, title]));
  const fencedLines = new Set();
  for (const unit of units) {
    if (unit.kind === config.vocabulary.kind.code) {
      for (let i = unit.start; i < unit.start + unit.lines.length; i++) fencedLines.add(i);
    }
  }
  return sections.flatMap(({ index: start, title }, position) => {
    if (title !== config.documentation_section) return [];
    const end = sections[position + 1]?.index ?? lines.length;
    const preamble = [];
    const blocks = [];
    for (let index = start + 1; index < end; index++) {
      if (subsections.has(index)) blocks.push({ heading: subsections.get(index), content: [] });
      else (blocks.at(-1)?.content ?? preamble).push({ index, text: lines[index], fenced: fencedLines.has(index) });
    }
    return [{ start, end, preamble, blocks }];
  });
}

export function collapseBlank(content) {
  return content.filter((line, position) => line.fenced || line.text.trim() !== "" || content[position - 1]?.text.trim() !== "");
}

export function trimBlank(content) {
  const filled = content.map((line, position) => (line.text.trim() === "" ? null : position)).filter((position) => position !== null);
  return filled.length ? content.slice(filled[0], filled.at(-1) + 1) : [];
}
