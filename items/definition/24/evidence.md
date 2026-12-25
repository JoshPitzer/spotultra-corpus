# Item definition 24: mirrored-azure-databricks-catalog

## Source

- [Mirrored Azure Databricks Unity Catalog definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mirrored-azuredatabricks-unitycatalog-definition): the parts, the members of `definition.json`, their values and what each mirroring mode does.
- [JSON schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/mirroredAzureDatabricksCatalog/definition/mirroredAzureDatabricksCatalogDefinition/1.0.0/schema.json), named by the article's examples: the same members and required members, and the address given for `$schema`.
- [Azure Databricks mirroring tutorial](https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks-tutorial): when a connection to the storage is needed.
- [Update definition reference](https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/update-mirrored-azure-databricks-catalog-definition): that an update overrides the definition.

## Service behaviour

Tested on 2026-12-24 (UTC) in a development tenant, with creates that differed in one setting, or in the schemas and tables they listed. No Azure Databricks connection was available, so the creates used a well-formed connection ID that does not exist, except where the ID was the thing tested, and **no create with a definition succeeded**.

Fabric checks the file before it looks up the connection, so the error shows how far a create got:

- `NotFound` ("not found"): the file was refused. The message does not name the member.
- A message that names the wrong mode or member: the file was refused.
- A message that no connection could be made with the ID given: the file passed the first checks. **Passed** below means only this. Fabric may still refuse the file, or ignore a member, once the connection works.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `definition.json` is required | The definition can be left out of a create. The item then has no catalog and no connection, `getDefinition` answered `NotFound`, and so did an update with a file that passes on a create. A file that a create refuses got the same answer, so this says nothing about updates in general |
| `$schema` | Refused when left out. Another address, and a word that is no address, passed |
| `mirroringMode` is required at each level | A file without it passed for the catalog and for a schema. A schema without it was treated as `Partial`: an excluded table in it was refused with the message for a partial schema. A table without it was also read as `Partial`, which a table cannot have, and was refused. An item created without a definition shows `Partial` for the catalog |
| `name` of a schema and of a table is required | A file without either passed |
| Letter case | `full` for the catalog's mode passed, and so did `CatalogName`, which one example in the article writes |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.json` alone is enough | The create got as far as the connection without `.platform` and without `definition.format`. An unknown format was refused with `InvalidDefinitionFormat`, and so was `JSON` on 2026-12-25 (UTC) |
| `catalogName` and `databricksWorkspaceConnectionId` are required | Refused when left out. An empty catalog name, a connection ID that is not a GUID, and one of only zeros were refused too |
| `storageConnectionId` and `mirrorConfiguration` can be left out | Files without them passed, also with a `Partial` catalog. A `storageConnectionId` that is not a GUID was refused. One that does not exist was refused with `PowerBINotAuthorizedException` |
| `autoSync` | `Enabled`, `Disabled` and leaving it out passed. Another word and `true` were refused |
| Values of `mirroringMode` | An invented value was refused at each level. `Partial` was refused for a table, in a `Full` and in a `Partial` schema, although the JSON schema allows it. A `Partial` schema in a `Full` catalog passed |
| `Exclude` for a table needs a `Full` schema | It passed in a `Full` schema and was refused in a `Partial` one |

### Also seen, not in the entry

These passed the first checks, although they are against the source:

- `Exclude` as the catalog's mode, and a schema set to `Exclude` in a `Partial` catalog. The article allows neither.
- A `Partial` schema with no `tables`, and an empty `mirrorConfiguration` in a `Partial` catalog.
- A member the source does not name, and a catalog name with a dot, which the JSON schema forbids.

A file that is not JSON and an empty object were refused with `NotFound`. A part with another file name was refused with `Unknown`.

### Not tested

These need a connection to an Azure Databricks workspace with Unity Catalog, and a catalog with at least two schemas of two tables each that the connection can read:

- A create that succeeds, and what `getDefinition` then returns.
- What `Full`, `Partial` and `Exclude` mirror at each level, and that schema and table names are given without their parent's name.
- Whether the files listed above as passing against the source are refused later, and what they mirror.
- What `autoSync` is when it is left out. An item created without a definition shows `Disabled`, which does not settle it.
- What an update does to members left out, and whether `catalogName` and the connections can be changed. The update reference says only that the definition is overridden.

This also needs a connection to ADLS Gen2 storage that is behind a firewall and holds the catalog's data:

- When `storageConnectionId` is needed. The tutorial has the user choose a connection to the storage when it is behind a firewall. That this connection is `storageConnectionId` is read from the article's description of the member, not stated by either page.

## Decisions

- `.platform` is left out. The article says it is optional, and no create needed it.
- `$schema` gives the one address the source names, although Fabric did not check it.
- The members marked as required are the ones the article requires, also where a file without them passed: a mode left out becomes `Partial` without a warning.
- Where the article and the JSON schema differ on the modes, the entry follows the article. The service agreed with it for a table; for the catalog it is not settled.
- The JSON schema's pattern for `catalogName` is left out: at most 255 characters, with no dot, slash, white space or control character. The client gives the name of a catalog that already exists.
- There is no `on_update`, because no update could be tested.
