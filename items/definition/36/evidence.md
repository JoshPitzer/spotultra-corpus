# Item definition 36: snowflake-database

## Source

- [Snowflake Database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/snowflake-database-definition): names one part, `SnowflakeDatabaseProperties.json`, and its two members. Fabric ignores that part, so the entry does not follow it.
- [Create Snowflake Database](https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/create-snowflake-database): `creationPayload`, and an example of a create with the same part.
- The part in the entry is in no Microsoft page read for it. It comes from the definition Fabric returned for a database created with `creationPayload`, and from the tests below.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant without a Snowflake connection, with creates and updates that differed in one member or part. After a create, the item was read back. "Unreadable" means that the create was reported as succeeded, and reading the item then failed with `InternalError` (500).

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The part is `exportedDefinition.json` | A create with `SnowflakeDatabaseProperties.json` left an unreadable item, whatever it held: both members empty, both filled in with a connection that does not exist, both `null`, only the name, only the connection, a connection ID that is not a GUID, or no members. A part with an unknown name did the same. With `exportedDefinition.json` the database was created with its name, and its SQL endpoint was provisioned |
| `ArtifactContents` is required | A create without it, or with an empty list, left an unreadable item |
| `ContentId` is `SnowflakeDatabaseCreationPayload` | Left out, or with another value, the item was unreadable |
| `Value` is required, and is text | Left out, the item was unreadable. An object in place of the text failed with `NotFound` |
| `snowflakeDatabaseName` is required in `Value` | Left out, with `connectionId` as `null`, the item was unreadable. An empty name was accepted and stored empty |
| `connectionId` can be left out | Left out or empty, the item was created with no connection. An ID that does not exist left an unreadable item. The same ID in `creationPayload` was refused with `ConnectionInaccessible` |
| An update does not change the name | Updates with either part were reported as succeeded. A name already set stayed, an empty name stayed empty, a connection ID that does not exist was not stored, and an unreadable item stayed unreadable |

### Confirmed as the source states it

Nothing in the entry. The names `snowflakeDatabaseName` and `connectionId` are the source's, in another part.

### Also seen, not in the entry

- `ContentType`, and the empty lists beside `ArtifactContents`, are in the definition Fabric returns. A create without them stored the same properties.
- `definition.format` with `JSON`, the only format the source names, was refused with `InvalidDefinitionFormat`. The creates that worked gave no format.
- A payload that is not JSON failed with `NotFound`, in either part.
- A second element in `ArtifactContents` was accepted. With the same `ContentId`, the name in the first element was used. With another `ContentId`, the database was created with its name as if the second element were not there.
- `creationPayload` and `definition` together were refused with `RequestWithDefinitionAndCreationPayloadNotSupported`. `creationPayload` with only a name worked. A create with neither was refused with `InvalidInput`, though the create page has an example of it.
- With unreadable items in the workspace, listing its Snowflake databases failed with `InternalError`. The general item list still returned them.
- The definition Fabric returned for an item with an empty name had an empty `ArtifactContents`, as for an unreadable item.

### Not tested

Each needs a Fabric connection to a Snowflake account that the caller can use, and a database in that account:

- A create with a working `connectionId` in `exportedDefinition.json`, and reading tables through the item.
- A create with a working `connectionId` in `SnowflakeDatabaseProperties.json`.
- An update that adds, changes or leaves out a working connection.

Also not tested:

- A connection that exists and that the caller cannot use, which needs such a connection.
- `connectionVariableReference` and `connection`, two members Fabric returned as `null` in `Value`. No page read for this entry describes them.

## Decisions

- The entry describes the part that works, not the documented one: a client that followed the source would get an item that cannot be read, from a create reported as succeeded.
- `.platform` is left out. Fabric returns it, and no create or update needed it.
