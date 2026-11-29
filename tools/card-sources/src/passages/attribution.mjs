export function urlsIn(text, patterns) {
  return [...text.matchAll(patterns.urlInText)].map((match) => trim(match[0], patterns));
}

function trim(url, patterns) {
  let value = url.replace(patterns.urlTrailing, "");
  while (value.endsWith(")") && count(value, ")") > count(value, "(")) value = value.slice(0, -1).replace(patterns.urlTrailing, "");
  return value;
}

function count(text, character) {
  return text.split(character).length - 1;
}

export function attributionOf(unit, text, config) {
  const { patterns } = config;
  const inline = urlsIn(text, patterns);
  const reference = inline.find((url) => patterns.reference.test(url));
  if (reference) return { kind: config.vocabulary.source.reference, target: reference, via: config.vocabulary.via.inline };
  if (unit.section === config.documentation_section && unit.heading) {
    const heading = headingAttribution(unit.heading, config);
    if (heading) return heading;
  }
  const documentation = inline.find((url) => patterns.documentation.test(url));
  if (documentation) return { kind: config.vocabulary.source.documentation, target: documentation, via: config.vocabulary.via.inline };
  return { kind: config.vocabulary.source.none, target: null, via: null };
}

function headingAttribution(heading, config) {
  const { patterns } = config;
  if (patterns.reference.test(heading)) return { kind: config.vocabulary.source.reference, target: heading, via: config.vocabulary.via.heading };
  if (patterns.documentation.test(heading)) return { kind: config.vocabulary.source.documentation, target: heading, via: config.vocabulary.via.heading };
  const spec = patterns.spec.exec(heading);
  if (spec) return { kind: config.vocabulary.source.spec, target: spec[1], via: config.vocabulary.via.heading };
  return null;
}
