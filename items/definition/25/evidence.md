# Item definition 25: mirrored-catalog

## Source

- [Mirrored Catalog definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mirrored-catalog-definition): the parts, the members of `MirroredCatalogDefinition.json`, which are required, the source types, and what leaving out `mountedTables` does.
- [JSON schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/mirroredCatalog/definition/mirroredCatalogDefinition/1.0.0/schema.json), named in the article's example: the same members and source types, and the accepted form of `$schema`.
- [mirrored-catalog.json](../../../tools/sources/authoring/mirroring/actions/mirrored-catalog.json), the spec copy of the create and update operations: `scope` must be `Selectable` in the List Scopes API, and an update cannot change the source type or the connection.
- [discovery.json](../../../tools/sources/authoring/mirroring/actions/discovery.json), the spec copy of the List Scopes and List Tables operations: the `fullyQualifiedScope` that List Tables returns is the one to use in `mountedTables`.

## Service behaviour

Tested on 2026-12-23 (UTC) in a development tenant, with creates that differed in one member or part. No connection to an external catalog was available, so every create named a well-formed connection ID that does not exist, and no item was created. Fabric checks the content first and looks up the connection after that. "Passed the content check" means that the only refusal was the missing connection. It does not show that a create with a real connection succeeds. Refusals are `InvalidInput` unless another code is given.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `type` has five values | Fabric refused a value outside the list and named ten supported types: the five, and `AzureMonitorMetricsMirroredCatalog`, `AzureMonitorTracesMirroredCatalog`, `SentinelCatalog`, `MirroredSPGlobalCatalog` and `GenericPolarisCatalog`. It then refused each of those other five as an invalid source type. The five in the entry passed the content check |
| `$schema` is required | The source marks it as required. A file without it, and one with an unrelated address, passed the content check |
| `connectionId` | Must be a GUID, and a connection that exists and that the caller can use. Both were refused otherwise |
| `MirroredCatalogDefinition.json` | The same content under another file name passed the content check |
| `fullyQualifiedScope` | The schema asks for at least one element, and Fabric's refusal of a missing one says it must not be empty. An empty list passed the content check |
| Other content | A `type` written in lower case and an unknown member passed the content check. Malformed JSON was refused |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `MirroredCatalogDefinition.json` is required | Refused with no parts. With `.platform` alone, and with no definition at all, refused with `MissingDefinition` |
| `properties`, its `source` and `type` are required | Refused without each. The message names `properties.source.type` in all three cases |
| `typeProperties` of the source and `connectionId` are required | Refused without each. The message names `connectionId` in both cases |
| `scope` is required and an array of strings | Refused without it, and as a string |
| `source`, `typeProperties`, `fullyQualifiedScope` and `tableName` of a table are required | Refused without each |
| `mountedTables` is optional | A file without it passed the content check, and so did one with a complete table |

### Not tested

These need a connection to an external catalog of one of the five types, with a selectable namespace that holds tables:

- That a create succeeds, with each `type`, and what it mirrors.
- Whether `$schema`, or the file name of the part, matters once the connection is found.
- That `scope` must be selectable. An empty list, the path that List Scopes gives for the root, passed the content check.
- That without `mountedTables` all tables under the scope are mirrored, later ones included. An empty list passed the content check; whether it means no tables or all is not known.
- What `fullyQualifiedScope` holds, as List Tables returns it: the whole path, as its name and the article's example suggest, or the path from `scope` down, as the spec copy can be read. A table outside `scope` passed the content check.
- Everything an update does, since it needs an existing item: whether a changed `type` or `connectionId` is refused or ignored, what happens to a changed `scope`, to tables left off the list, and to `mountedTables` left out. With an item ID that does not exist, the update and getDefinition both answered `ItemNotFound`.
- What getDefinition returns.
- Which kind of connection each `type` needs. No source states it.

## Decisions

- `.platform` is left out. The article says it is optional, and no refusal asked for it.
- `$schema` stays required, with version 1.0.0, the only one the sources name. That it can be left out is not shown until a create without it succeeds.
- `type` holds the values that passed the content check, not those that Fabric's refusal names. The article and the schema say more may be added.
- `on_update` of `type` and `connectionId` is stated from the spec copy and is not tested.
- `format` is left out of the entry. The article names one, `MirroredCatalogDefinition`. Leaving it out and sending that name both passed the content check. Another name was refused with `InvalidDefinitionFormat`.
