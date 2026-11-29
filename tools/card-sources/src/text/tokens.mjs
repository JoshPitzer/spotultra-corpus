export function tokens(text, patterns) {
  const plain = patterns.replace.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
  return plain.toLowerCase().match(patterns.token) ?? [];
}

export const joined = (list) => ` ${list.join(" ")} `;

export function contains(haystack, needle) {
  return needle.length > 0 && haystack.includes(joined(needle));
}

export function windows(list, size) {
  const result = [];
  for (let start = 0; start + size <= list.length; start += 1) result.push(list.slice(start, start + size));
  return result;
}
