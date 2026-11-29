function sectionRows(description, heading) {
  const lines = (description ?? "").split("\n");
  const start = lines.findIndex((line) => line.trim() === heading);
  if (start < 0) return null;
  const rows = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith("#")) break;
    if (line.trim().startsWith("|")) rows.push(line.trim());
  }
  return rows.length > 2 ? rows.slice(2) : null;
}

function supported(rows, pattern, word) {
  const row = rows.find((line) => new RegExp(pattern, "i").test(line));
  if (!row) return null;
  return new RegExp(`\\|\\s*${word}\\s*\\|\\s*$`, "i").test(row);
}

export function deriveIdentity({ operation, pathKey, method, specPath, rules }) {
  const rows = sectionRows(operation.description, rules.section);
  if (!rows) return null;
  const user = supported(rows, rules.rows.user, rules.supported);
  const application = supported(rows, rules.rows.application, rules.supported);
  if (user === null || application === null || (!user && !application)) return null;
  const value = user && application ? rules.values.both : user ? rules.values.user : rules.values.application;
  return {
    execution_identity: value,
    authority: [
      {
        source: specPath,
        source_locator: `paths[${JSON.stringify(pathKey)}][${JSON.stringify(method)}].description § ${JSON.stringify(rules.section)} ${rules.locatorSuffix}`,
        statement: rows.join("\n"),
      },
    ],
  };
}

export function identityDocument({ plane, id, operation, derived, existing, rules }) {
  const document = { ...rules.header, plane, spotultra_id: id, operation, execution_identity: derived?.execution_identity ?? existing?.execution_identity };
  const authority = derived?.authority ?? existing?.authority;
  if (authority) document.authority = authority;
  return document;
}
