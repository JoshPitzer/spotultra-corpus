const SPACE = " \t\n\r";
const SCALAR_END = ",}] \t\n\r";

function skip(text, at) {
  let next = at;
  while (next < text.length && SPACE.includes(text[next])) next += 1;
  return next;
}

function stringEnd(text, at) {
  let next = at + 1;
  while (text[next] !== '"') next += text[next] === "\\" ? 2 : 1;
  return next + 1;
}

function scalarEnd(text, at) {
  let next = at;
  while (next < text.length && !SCALAR_END.includes(text[next])) next += 1;
  return next;
}

function list(text, at, close, entry) {
  let next = skip(text, at + 1);
  if (text[next] === close) return next + 1;
  for (;;) {
    next = skip(text, entry(skip(text, next)));
    if (text[next] === close) return next + 1;
    next += 1;
  }
}

function node(text, at) {
  if (text[at] === "{") {
    const keys = [];
    const members = new Map();
    const end = list(text, at, "}", (start) => {
      const keyEnd = stringEnd(text, start);
      const key = JSON.parse(text.slice(start, keyEnd));
      const child = node(text, skip(text, skip(text, keyEnd) + 1));
      keys.push(key);
      members.set(key, child.layout);
      return child.end;
    });
    return { layout: { keys, members }, end };
  }
  if (text[at] === "[") {
    const items = [];
    const end = list(text, at, "]", (start) => {
      const child = node(text, start);
      items.push(child.layout);
      return child.end;
    });
    return { layout: { items }, end };
  }
  const end = text[at] === '"' ? stringEnd(text, at) : scalarEnd(text, at);
  return { layout: { raw: text.slice(at, end) }, end };
}

export function parseLayout(text) {
  return node(text, skip(text, 0)).layout;
}
