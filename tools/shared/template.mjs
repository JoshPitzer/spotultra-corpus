export function fill(template, values) {
  return template.replace(/\{([A-Za-z]+)\}/g, (placeholder, name) => (Object.hasOwn(values, name) ? String(values[name]) : placeholder));
}
