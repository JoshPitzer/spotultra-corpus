const RUNS = /\d+|\D+/g;

export function byCodeUnit(left, right) {
  if (left < right) return -1;
  return left > right ? 1 : 0;
}

function byNumber(left, right) {
  const a = left.replace(/^0+(?=\d)/, "");
  const b = right.replace(/^0+(?=\d)/, "");
  return a.length - b.length || byCodeUnit(a, b);
}

export function byNumberedCodeUnit(left, right) {
  const a = left.match(RUNS) ?? [];
  const b = right.match(RUNS) ?? [];
  for (let index = 0; index < Math.min(a.length, b.length); index += 1) {
    const numeric = /^\d/.test(a[index]) && /^\d/.test(b[index]);
    const order = numeric ? byNumber(a[index], b[index]) : byCodeUnit(a[index], b[index]);
    if (order) return order;
  }
  return a.length - b.length || byCodeUnit(left, right);
}
