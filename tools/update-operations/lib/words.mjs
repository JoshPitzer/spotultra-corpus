export function splitCamel(text, separator = " ") {
  return text.replace(/([a-z0-9])([A-Z])/g, `$1${separator}$2`).replace(/([A-Z]+)([A-Z][a-z])/g, `$1${separator}$2`);
}
