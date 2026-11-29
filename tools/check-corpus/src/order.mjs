const pieces = (text) => text.match(/\d+|\D+/g) ?? [];
const isDigits = (piece) => /^\d/.test(piece);

export function compareNatural(left, right) {
  const a = pieces(left);
  const b = pieces(right);
  for (let position = 0; position < Math.min(a.length, b.length); position += 1) {
    if (a[position] === b[position]) continue;
    if (isDigits(a[position]) && isDigits(b[position]) && Number(a[position]) !== Number(b[position])) {
      return Number(a[position]) - Number(b[position]);
    }
    return a[position] < b[position] ? -1 : 1;
  }
  return a.length - b.length;
}
