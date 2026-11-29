export const escapePattern = (value) => value.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

export const names = (paragraph, planeId, boundary) => new RegExp(`${boundary.before}${escapePattern(planeId)}${boundary.after}`).test(paragraph);
