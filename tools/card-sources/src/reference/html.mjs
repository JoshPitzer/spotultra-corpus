export function htmlToText(html, rules) {
  const main = new RegExp(rules.main).exec(html)?.[1] ?? "";
  const text = main
    .replace(new RegExp(rules.drop, "g"), " ")
    .replace(new RegExp(rules.block, "g"), "\n")
    .replace(new RegExp(rules.tag, "g"), " ");
  return decode(text, rules).replace(/[ \t\r\f\v]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

function decode(text, rules) {
  return text.replace(new RegExp(rules.entity_pattern, "gi"), (entity, body) => {
    if (body[0] !== "#") return rules.entities[body.toLowerCase()] ?? entity;
    const code = body[1].toLowerCase() === "x" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
    return String.fromCodePoint(code);
  });
}
