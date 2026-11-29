function maskCode(text) {
  return text.replace(/`[^`\n]*`/g, (match) => " ".repeat(match.length));
}

export function balanced(text, pairs) {
  const masked = maskCode(text);
  return pairs.every(([open, close]) => (open === close ? count(masked, open) % 2 === 0 : count(masked, open) === count(masked, close)));
}

function count(text, character) {
  return text.split(character).length - 1;
}

export function findQuotes(text, pairs, minWords) {
  const masked = maskCode(text);
  return pairs
    .flatMap(([open, close]) => spans(masked, open, close))
    .sort((a, b) => a.start - b.start)
    .map((span) => ({ ...span, text: text.slice(span.start + 1, span.end - 1) }))
    .filter((span) => span.text.trim().split(/\s+/).length >= minWords);
}

function spans(masked, open, close) {
  const result = [];
  let from = 0;
  for (;;) {
    const start = masked.indexOf(open, from);
    if (start < 0) return result;
    const end = masked.indexOf(close, start + 1);
    if (end < 0) return result;
    result.push({ start, end: end + 1 });
    from = end + 1;
  }
}
