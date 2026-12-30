import { balanced } from "./quotes.mjs";

export function units(lines, start, config) {
  return scanCard(lines, start, config).units;
}

export function scanCard(lines, start, config) {
  const state = { result: [], headings: [], current: null, fence: null, section: null, heading: null };
  for (let index = start; index < lines.length; index += 1) step(state, lines[index], index, config);
  close(state);
  if (state.fence) state.result.push(state.fence);
  return { units: state.result, headings: state.headings };
}

function step(state, line, index, config) {
  if (state.fence) {
    state.fence.lines.push(line);
    if (line.startsWith(config.markdown.fence)) {
      state.result.push(state.fence);
      state.fence = null;
    }
    return;
  }
  const open = state.current && !balanced(state.current.lines.join("\n"), config.quote_pairs, config.patterns.inlineCode);
  if (open && line.trim() !== "") {
    state.current.lines.push(line);
    return;
  }
  if (line.startsWith(config.markdown.fence)) {
    close(state);
    state.fence = unit(config.vocabulary.kind.code, index, line, state);
    return;
  }
  const heading = [config.markdown.section, config.markdown.subsection].find((marker) => line.startsWith(marker + " "));
  if (heading) {
    close(state);
    const title = line.slice(heading.length + 1);
    state.headings.push({ index, marker: heading, title });
    if (heading === config.markdown.section) [state.section, state.heading] = [title, null];
    else state.heading = title;
    return;
  }
  if (line.trim() === "") return close(state);
  if (state.current && !config.patterns.listItem.test(line) && /^\s/.test(line)) {
    state.current.lines.push(line);
    return;
  }
  close(state);
  state.current = unit(config.vocabulary.kind.text, index, line, state);
}

function unit(kind, index, line, state) {
  return { kind, start: index, lines: [line], section: state.section, heading: state.heading };
}

function close(state) {
  if (state.current) state.result.push(state.current);
  state.current = null;
}
