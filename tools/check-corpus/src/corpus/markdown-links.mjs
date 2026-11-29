export function linkLabelBounds(text) {
  const openings = [];
  const bounds = new Set();
  for (const token of text.matchAll(/\\[\s\S]|\[|\]/g)) {
    if (token[0] === "[") openings.push(token.index);
    else if (token[0] === "]" && openings.length) {
      const start = openings.pop();
      if (text[token.index + 1] === "(") {
        bounds.add(start);
        bounds.add(token.index);
      }
    }
  }
  return bounds;
}

export function endOfDestination(text, start, groups, labelBounds) {
  let depth = 0;
  for (let at = start; at < text.length; at++) {
    if (labelBounds?.has(at)) return at;
    const char = text[at];
    if (char === "\\" && /[!-/:-@\[-`{-~]/.test(text.charAt(at + 1))) {
      at++;
      continue;
    }
    if (groups.externalAngle !== undefined) {
      if (char === ">" || char === "\n" || char === "\r") return at;
    } else {
      if (/\s/.test(char) || (groups.externalBare !== undefined && /[<>"`]/.test(char))) return at;
      if (char === "(") depth++;
      if (char === ")") {
        if (depth === 0) return at;
        depth--;
      }
    }
  }
  return text.length;
}
