import { recordKind } from "./published-labels.mjs";
import { collectionKey, inputsOf, isParameter, leafPaths, segmentsOf, successVariants } from "./contract.mjs";
import { ARRAY, CONFIG, CONTENT, DOT, PARAMETERS, PUBLISHED_CONTRACT, RESPONSE } from "./settings.mjs";

function contentCollection(corpus, getPlaces, op) {
  const segments = segmentsOf(op.contract.path);
  const whole = collectionKey(op.contract.host, segments);
  if (getPlaces.has(whole)) return whole;
  let last = -1;
  segments.forEach((segment, index) => { if (index > 0 && isParameter(segment) && !isParameter(segments[index - 1])) last = index; });
  return last < 0 ? whole : collectionKey(op.contract.host, segments.slice(0, last));
}

export function getPlacesOf(corpus) {
  return new Set([...corpus.live.values()].filter((op) => op.contract.method === CONFIG.operations.list_method).map((op) => collectionKey(op.contract.host, segmentsOf(op.contract.path))));
}

const isContentRead = (contract) => contract.method === CONFIG.operations.content_read_method || contract.effect === PUBLISHED_CONTRACT.vocabulary.readEffect;

function membersUnder(members, top) {
  return leafPaths(members).filter((entry) => entry.name === top || entry.name.startsWith(`${top}${DOT}`) || entry.name.startsWith(`${top}${ARRAY}`));
}

function contentInputs(op, members) {
  const body = op.contract.body;
  if (!body?.members || (body.root && body.root.type !== "object")) return [];
  const tops = [...new Set(body.members.map((m) => m.name.split(DOT)[0]))];
  return tops.flatMap((top) => {
    const under = membersUnder(body.members, top);
    const composite = under.length > 1 || under.some((entry) => entry.member.type === "array" && entry.member.items?.members);
    const prefix = `body:${top}`;
    const person = members.some((record) => record.kind === recordKind("record_person") && (record.member === prefix || record.member.startsWith(`${prefix}${DOT}`) || record.member.startsWith(`${prefix}${ARRAY}`)));
    return composite && person ? [{ top, input: prefix, under }] : [];
  });
}

function contentReturned(producer, top, under) {
  return successVariants(producer.contract).some((variant) => {
    const returned = new Map(membersUnder(variant.members ?? [], top).map((entry) => [entry.name, entry.member.type]));
    return returned.size > 0 && under.every((entry) => returned.get(entry.name) === entry.member.type);
  });
}

function contentCarries(producer, target) {
  const options = new Set(inputsOf(producer.contract).filter((input) => input.section === PARAMETERS.query && !input.required).map((input) => input.name));
  return CONTENT.carried_options
    .filter((name) => options.has(name) && target.under.some((entry) => entry.name === `${target.top}${DOT}${name}` && !CONFIG.container_types.includes(entry.member.type)))
    .map((name) => ({ input: `${target.input}${DOT}${name}`, from_producer: `${PARAMETERS.query}:${name}` }));
}

export function contentProblem(corpus, getPlaces, op, members, entry) {
  const target = contentInputs(op, members).find((candidate) => candidate.input === entry.input);
  if (!target) return "content_input_invalid";
  for (const handOver of entry.handed_over_by) {
    const producer = corpus.live.get(handOver.operation);
    if (!producer || producer.key === op.key || !isContentRead(producer.contract)) return "content_producer_invalid";
    if (JSON.stringify(handOver.carries ?? []) !== JSON.stringify(contentCarries(producer, target))) return "content_carries_invalid";
    if (handOver.returns !== `${RESPONSE}${target.top}` || !contentReturned(producer, target.top, target.under)) return "content_not_returned";
    if (contentCollection(corpus, getPlaces, producer) !== contentCollection(corpus, getPlaces, op)) return "content_collection_differs";
  }
  return undefined;
}

function definitionOf(corpus, op, collection, target) {
  if (target.top !== CONTENT.definition_input) return undefined;
  const id = corpus.items.find((item) => collectionKey(op.contract.host, segmentsOf(item.collection)) === collection)?.id;
  if (id === undefined) return undefined;
  const replaces = collectionKey(op.contract.host, segmentsOf(op.contract.path)) !== collection;
  return { definition_ref: id, ...(replaces ? { replaces } : {}) };
}

export function unlinkedDefinitions(corpus, documents) {
  const linked = new Set([...documents.values()].flatMap((document) => (document.content ?? []).map((entry) => entry.definition_ref)));
  return corpus.items.filter((item) => !linked.has(item.id));
}

export function contentPairings(corpus, getPlaces, op, members) {
  const collection = contentCollection(corpus, getPlaces, op);
  const out = [];
  for (const target of contentInputs(op, members)) {
    const producers = [...corpus.live.values()].filter((producer) => producer.key !== op.key && isContentRead(producer.contract)
      && contentCollection(corpus, getPlaces, producer) === collection && contentReturned(producer, target.top, target.under));
    const definition = definitionOf(corpus, op, collection, target);
    if (producers.length) out.push({ input: target.input, ...definition, handed_over_by: producers.map((producer) => {
      const carries = contentCarries(producer, target);
      return { operation: producer.key, returns: `${RESPONSE}${target.top}`, ...(carries.length ? { carries } : {}) };
    }) });
  }
  return out;
}
