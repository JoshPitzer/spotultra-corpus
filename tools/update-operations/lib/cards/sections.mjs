import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";

function sectionBounds(lines, heading) {
  const start = lines.findIndex((line) => line === heading);
  if (start < 0) return null;
  const next = lines.findIndex((line, index) => index > start && /^#{1,2} /.test(line));
  return { start, end: next < 0 ? lines.length : next };
}

function blocksOf(lines) {
  return lines.join("\n").split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);
}

function assemble(before, heading, blocks, after) {
  const section = [heading, ...blocks].join("\n\n");
  const parts = [before.join("\n").replace(/\n+$/, ""), section, after.join("\n").replace(/^\n+/, "")].filter(Boolean);
  return `${parts.join("\n\n").replace(/\n+$/, "")}\n`;
}

export function replaceParagraph(body, heading, marker, paragraph) {
  const lines = body.split("\n");
  const bounds = sectionBounds(lines, heading);
  if (!bounds) throw new Error(fill(diagnostics.missingSection, { heading }));
  const kept = blocksOf(lines.slice(bounds.start + 1, bounds.end)).filter((block) => !block.startsWith(marker));
  return assemble(lines.slice(0, bounds.start), heading, [...kept, paragraph], lines.slice(bounds.end));
}

export function replaceSection(body, heading, content) {
  const lines = body.split("\n");
  const bounds = sectionBounds(lines, heading) ?? { start: lines.length, end: lines.length };
  return assemble(lines.slice(0, bounds.start), heading, [content], lines.slice(bounds.end));
}
