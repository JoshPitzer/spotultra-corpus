import { messages, format } from "./text.mjs";
function expression(pattern, flags, name) {
  try {
    return new RegExp(pattern, flags);
  } catch (error) {
    throw new Error(format(messages.compile.invalidRegex, name, error.message));
  }
}

export function compileRelease(release) {
  const names = release.switches.join("|");
  return {
    switches: release.switches,
    names,
    switchPattern: new RegExp(`^(${names})=(true|false)$`),
    variantPattern: new RegExp(`^(${names})=true$`),
    suffixPattern: new RegExp(`_\\((${names})\\)$`, "i"),
  };
}

export function compilePages(pages) {
  const readings = pages.readings.map((reading, index) => ({
    ...reading,
    match: expression(reading.match, "", `pages.readings[${index}].match`),
    ...(reading.drop === undefined ? {} : { drop: expression(reading.drop, "", `pages.readings[${index}].drop`) }),
  }));
  return { ...pages, readings };
}

export function compileLifecycle(lifecycle, release) {
  const expand = (pattern) => pattern.split("{release}").join(release.names);
  const list = (name, flags) => lifecycle[name].map((pattern, index) => expression(expand(pattern), flags, `lifecycle.${name}[${index}]`));
  return {
    deprecation: list("deprecationPatterns", "im"),
    notice: list("noticePatterns", "im"),
    preview: list("previewPatterns", "im"),
    date: expression(lifecycle.datePattern, "", "lifecycle.datePattern"),
    link: expression(lifecycle.linkPattern, "g", "lifecycle.linkPattern"),
    window: lifecycle.window,
    statementLength: lifecycle.statementLength,
  };
}
