import { annotate } from "./annotate.mjs";
import { documentationUrl } from "../sources/documentation.mjs";
import { collapseBlank, parseSections, trimBlank } from "./section.mjs";

export function rewriteSection(card, moves, config) {
  const { lines } = card;
  if (!moves.length) return lines;
  const rewritten = [...lines];
  for (const section of parseSections(card, config).reverse()) {
    const selected = moves.filter(({ group }) => group[0].line - 1 > section.start && group[0].end <= section.end);
    if (selected.length) {
      const body = rewriteBody(lines, section, selected, config);
      rewritten.splice(section.start + 1, section.end - section.start - 1, ...body);
    }
  }
  return rewritten;
}

function rewriteBody(lines, section, moves, config) {
  const movedLines = new Set(moves.flatMap(({ group }) => range(group[0].line - 1, group[0].end)));
  const targets = targetBlocks(moves, lines, config);
  const kept = section.blocks.map((block) => keepBlock(block, movedLines, targets, config)).filter(Boolean);
  const merged = mergeTargets(kept, targets);
  const body = [...trimBlank(section.preamble).map((line) => line.text), ...merged.flatMap((block) => ["", config.markdown.subsection + " " + block.heading, "", ...block.lines])];
  return [...(body[0] === "" ? body : ["", ...body]), ""];
}

function range(from, to) {
  return Array.from({ length: to - from }, (_, offset) => from + offset);
}

function headingFor(target, config) {
  if (target.kind === config.vocabulary.source.spec) return config.headings.spec.replace("{path}", target.path);
  return config.headings.documentation.replace("{url}", documentationUrl(target.path, config));
}

function targetBlocks(moves, lines, config) {
  const blocks = new Map();
  for (const { group, target } of moves.sort((a, b) => a.group[0].line - b.group[0].line)) {
    const heading = headingFor(target, config);
    if (!blocks.has(heading)) blocks.set(heading, { heading, lines: [], sources: new Set() });
    const block = blocks.get(heading);
    const text = lines.slice(group[0].line - 1, group[0].end).join("\n");
    block.lines.push(...annotate(text, group, config).split("\n"));
    if ((lines[group[0].end] ?? "").trim() === "") block.lines.push("");
    block.sources.add(group[0].attribution.target);
  }
  for (const block of blocks.values()) while (block.lines.at(-1) === "") block.lines.pop();
  return blocks;
}

function keepBlock(block, movedLines, targets, config) {
  const content = trimBlank(collapseBlank(block.content.filter((line) => !movedLines.has(line.index))));
  if (content.length) return { heading: block.heading, lines: content.map((line) => line.text) };
  const emptied = block.content.some((line) => movedLines.has(line.index));
  if (!emptied) return { heading: block.heading, lines: [] };
  const superseded = [...targets.values()].some((target) => target.sources.has(block.heading) && config.patterns.documentation.test(block.heading));
  return superseded ? null : { heading: block.heading, lines: [config.reference_note] };
}

function mergeTargets(kept, targets) {
  const existing = new Map(kept.map((block) => [block.heading, block]));
  const added = [];
  for (const [heading, target] of targets) {
    if (existing.has(heading)) existing.get(heading).lines.push(...target.lines);
    else added.push({ heading, lines: target.lines });
  }
  return [...added, ...kept];
}
