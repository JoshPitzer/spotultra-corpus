# Item definition 13: event-schema-set

## Source

- [EventSchemaSet definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/eventschemaset-definition): the part, its members, which are required, and the examples.
- [Create Event Schema Set](https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/create-event-schema-set) and [Update Event Schema Set Definition](https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/update-event-schema-set-definition): sample requests with another part name, and what an update is said to do.
- [xRegistry message specification](https://github.com/xregistry/spec/blob/main/message/spec.md), which the article links to for `protocol` and `protocolOptions`. The link follows a moving branch: release candidates 1 to 3 name `HTTP/1.1`, `HTTP/2` and `HTTP/3`, and the current text names `HTTP`.
- [Schema Registry limitations](https://learn.microsoft.com/fabric/real-time-intelligence/schema-sets/schema-registry-limitations): Avro 1.12 as the only schema format, and a schema name of at most 50 characters in schema-aware eventstreams.
- [Eventstream definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/eventstream-definition): searched for a way to name a schema set. It gives none.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of event schema sets that differed in one member or part. Each result is what Fabric answered, or what `getDefinition` returned afterwards. Many refusals carry no reason: "a bare 500" below is `InternalError` with no detail. No create refused that way left an item.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The part is `EventSchemaSetDefinition.json` | The definition article says so, the samples of the create and update pages say `EventSchemaSetV1.json`. Fabric accepted the first and returns it. It refused the second with a bare 500, on create and on update, and an invented name on create |
| An update merges by `id` | The update page says the definition is overridden. After updates that left out a schema, a version or every event type, all of them were still there. A new event type or version was added to the stored ones |
| An event type that is sent replaces the stored one | `description`, `envelopeMetadata`, `schemaUrl` and `schemaFormat` left out of it were cleared |
| Reusing a version's `id` overwrites it | An update with the same `id` and another schema replaced the stored schema, and no version was added |
| `eventTypes` and `schemas` are required | The source marks both as not required. Without either, the create was refused with `UnknownError`, and so was an update without `schemas`. `[]` was accepted for each |
| `versions` is required, with at least one entry, and `schema` in each | The source marks both as not required. Without either, and with an empty `versions`, the create was refused because the schema was invalid |
| `schemaFormat` is required with `schemaUrl` or `schema` | The source marks it as not required. Fabric refused both cases without it, and accepted an event type with none of the three |
| `format` of a version is one of four languages, with a version | The source gives `JsonSchema`. Fabric refused `JsonSchema`, `Avro`, `Protobuf` and `XSD` alone, and an invented name, and named these four. It accepted `Avro/1.12.0`, `Avro/1.11.0`, `JsonSchema/draft-07`, `JsonSchema/2020-12`, `Protobuf/3` and `XSD/1.1`. It does not check the number: `Avro/99` was accepted |
| `schemaFormat` follows the same rule | An invented name was refused with the same list. A language other than that of the schema it points to was accepted |
| `id` characters | Not in the source. An `id` with a space was refused for an event type, a schema and a version, and the error named the allowed characters. Periods, hyphens, underscores and tildes were accepted. Schema and event type `id`s of 51 and 129 characters were accepted and returned in full |
| `schemaUrl` is not checked | A URL to a schema that does not exist, a bare schema `id`, and a URL to one version were all accepted and stored as sent |
| `protocol` needs `protocolOptions` | Not in the source. Refused without it, and the error said so. `protocolOptions` alone was accepted |
| `protocol` and the `format` of an event type are free text | `HTTP`, `HTTP/1.1`, `HTTP/2`, `HTTP/3`, `AMQP/1.0`, `MQTT/3.1.1`, `MQTT/5.0`, `KAFKA` and `NATS` were accepted, and so was an invented protocol, and options that no protocol has. For `format`, `CloudEvents/1.0`, `CloudEvents` and an invented name were accepted |
| `eventTypeCategory` is not in the entry | The source allows `EventType` and `BusinessEventType`. Fabric also accepted another word and an object, as it does for a member it does not know, and returned none of them |
| `description` of a schema is not in the entry | Fabric did not keep it: it returned the description of the latest version instead, or none |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The needed members are enough | A set with one event type (`id`, `format`, `schemaUrl`, `schemaFormat`) and one schema with one version was created, and all of it was returned |
| `id` and `format` are required | Left out of an event type, a schema or a version, each was refused with a bare 500 |
| `format` of a schema | Required, but Fabric stores the format of the latest version in its place, even over an invented name |
| `schema` and `schemaUrl` exclude each other | Refused together, and the error said so. `schema` alone was accepted and stored in the event type |
| `schema` is text | A JSON object was refused with a bare 500, in a version and in an event type. Text that is not valid in the named language was refused in a version, but accepted and stored in an event type |
| Each `id` is unique in its list | A repeated event type, schema or version was refused. Two schemas may each have a `v1` |
| `envelopeMetadata` | Can be left out. An attribute of the client's own, one without `type` or without `required`, an invented `type`, and a `type` value that differs from the event type's `id` were accepted. A number as `value` was stored as text |

### Not tested

- Use of a set by an eventstream or as business events. The set does not run by itself, and the eventstream definition gives no way to name one: it needs an eventstream that is associated with the set in the portal. Until then these are open: whether events are matched when the `type` attribute has no value or `schemaUrl` names no schema, and which schema languages work there. The same goes for the two limits of the Schema Registry page. A definition is accepted beyond both.
- Whether `eventTypeCategory` has an effect that `getDefinition` does not show. It needs the business events view of the portal.

## Decisions

- `.platform` is left out. No create or update needed it.
- A set can be created without a definition; it is then empty. The part is `required` because a definition without it is refused.
- `definition.format` is not in the entry. No request needed it, and an invented value was refused with `InvalidDefinitionFormat`. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
- The members of `protocolOptions` are left out. They depend on `protocol`, xRegistry defines them, and Fabric does not check them.
- The content of `schema` is left out. The client designs it.
