const reserved = new Set(["constructor", "prototype", "__proto__"]);

export const exact = (value, keys) => value !== null && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));

export const word = (value) => typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(value) && !reserved.has(value);
