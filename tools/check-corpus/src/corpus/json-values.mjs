export const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

export const fieldOf = (value, key) => (isRecord(value) ? value[key] : undefined);

export function findKey(value, key, location = "") {
  if (Array.isArray(value)) {
    return value.flatMap((item, position) => findKey(item, key, `${location}[${position}]`));
  }
  if (!isRecord(value)) return [];
  return Object.entries(value).flatMap(([name, child]) => {
    const childLocation = location === "" ? name : `${location}.${name}`;
    const found = name === key ? [{ location: childLocation, value: child, holder: value }] : [];
    return [...found, ...findKey(child, key, childLocation)];
  });
}
