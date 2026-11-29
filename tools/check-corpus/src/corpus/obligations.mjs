export function sourceObligations(reader, body, keys) {
  const obligations = [];
  const domains = [];
  const shapes = new Map();
  const shapeOf = (tag, value) => {
    const values = shapes.get(tag) ?? new Map();
    shapes.set(tag, values);
    const shape = values.get(value) ?? { objects: new Set(), required: new Set() };
    values.set(value, shape);
    return shape;
  };
  const elements = (schema, owner, stack, frame) => {
    const items = reader.firstItems(schema);
    const at = `${owner}${keys.element}`;
    const ref = reader.nameOf(items);
    if (ref !== null && stack.includes(ref)) return;
    const nested = ref === null ? stack : [...stack, ref];
    if (reader.isRecordSchema(items)) visit(items, { prefix: `${at}${keys.separator}`, object: at, boundary: { element: at }, reaches: true, stack: nested, shapes: frame.shapes }, true);
    else if (reader.typeOf(items) === "array") elements(items, at, nested, frame);
  };
  const property = (schema, name, isRequired, frame) => {
    const path = `${frame.prefix}${name}`;
    const ref = reader.nameOf(schema);
    const recursive = ref !== null && frame.stack.includes(ref);
    const record = reader.isRecordSchema(schema) && !recursive;
    const stack = ref === null ? frame.stack : [...frame.stack, ref];
    if (isRequired) {
      obligations.push({ path, parent: frame.object, record, boundary: frame.boundary, reaches: frame.reaches });
      for (const shape of frame.shapes) shape.required.add(path);
    }
    if (record) {
      for (const shape of frame.shapes) shape.objects.add(path);
      visit(schema, { ...frame, prefix: `${path}${keys.separator}`, object: path, reaches: frame.reaches && isRequired, stack }, true);
    } else if (!recursive && reader.typeOf(schema) === "array") elements(schema, path, stack, frame);
  };
  const switches = (schema, frame) => {
    const found = reader.switchOf(schema);
    if (found === null || found.domain.length === 0) return;
    const tag = `${frame.prefix}${found.tag}`;
    if (found.concrete) domains.push({ tag, values: found.domain.map((subtype) => subtype.value) });
    const skip = new Set([...reader.properties(found.base).keys(), ...reader.properties(schema).keys()]);
    const held = [];
    for (const subtype of found.domain) {
      const shape = shapeOf(tag, subtype.value);
      const start = obligations.length;
      const boundary = { tag, value: subtype.value };
      visit(subtype.schema, { ...frame, boundary, reaches: true, stack: [...frame.stack, subtype.name], shapes: [...frame.shapes, shape] }, false, skip);
      held.push(obligations.slice(start).filter((entry) => entry.boundary === boundary && entry.reaches));
    }
    for (const entry of held[0]) {
      if (held.every((list) => list.some((other) => other.path === entry.path))) obligations.push({ ...entry, boundary: frame.boundary, reaches: frame.reaches, inferred: true });
    }
  };
  const visit = (schema, frame, switched, skip = new Set()) => {
    const required = reader.required(schema);
    for (const [name, child] of reader.properties(schema)) if (!skip.has(name)) property(child, name, required.has(name), frame);
    if (switched) switches(schema, frame);
  };
  const ref = reader.nameOf(body);
  visit(body, { prefix: "", object: "", boundary: { root: true }, reaches: true, stack: ref === null ? [] : [ref], shapes: [] }, true);
  return { obligations, domains, shapes };
}
