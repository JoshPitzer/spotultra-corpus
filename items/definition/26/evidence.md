# Item definition 26: mirrored-database

## Source

- [Mirrored database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mirrored-database-definition): the parts, and the members of `mirroring.json` with their types, values and which are required.
- [Microsoft Fabric mirroring public REST API](https://learn.microsoft.com/en-us/fabric/database/mirrored-database/mirrored-database-rest-api), linked from the article: the `properties` wrapper in every example, what `defaultSchema` is for, and what an update can change.

## Service behaviour

Tested from 2026-12-23 to 2026-12-24 (UTC) in a development tenant, with creates, updates, starts and stops of mirrored databases that differed in one setting. Open mirroring (`GenericMirror`) ran end to end: small Parquet files were put in the landing zone, and the mirrored tables were read back. The other source types were tested only as far as Fabric goes without a connection. A create checks little: many faults are reported only when mirroring starts, or in the mirroring status after it.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `properties` holds everything | The article's tables put its members at the top of the file. Fabric refused that with `InvalidMirroringDefinition`, which says `properties` is required |
| `source.typeProperties` is not needed for `GenericMirror` | The source marks it as required. A file without it was accepted, and its table was mirrored |
| `connection` is needed to start | For the eleven types other than `GenericMirror` and `SAP`, a create without it was accepted. The start was refused with `InvalidMirroringDefinition`, which says the source connection is invalid or missing |
| `subType` is required for `SAP` | The source does not say so. A create without it was refused, with and without `landingZone`, and so was a made-up value. `Datasphere` was accepted |
| `defaultSchema` | The source does not say what happens without it or which value it takes. Without it, table `beta` of schema `sales` became `dbo.sales_beta`. With `dbo` it became `sales.beta`. With the made-up name `custom`, a table without a schema was put in a `custom` folder |
| `schemaName` can be left out | The source marks it as required. A table without a schema was listed without it and was mirrored |
| `mountedTables` as `[]` | Not in the source. The one table in the landing zone was mirrored |
| `retentionInDays` is 1 to 30 | A create with 0 or 31 was accepted, and the start was refused with this range in the message. 1 and 30 started |
| An update replaces everything | The source does not say what happens to a setting left out. `mountedTables`, `retentionInDays` and `enableDeltaChangeDataFeed` were cleared, and every table was mirrored again |
| `defaultSchema` left out of an update | While mirroring ran, Fabric refused it with `InvalidPropertyChangeInMirroringDefinition`, as it refused adding one |
| The source type is fixed while mirroring runs | The source names only connection, database and default schema. Changing the type on a running open mirror was refused with the same error. On an item that had not started, the type was changed |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| A file with only the needed settings | `source.type`, `target.type` and `format`, with an empty `source.typeProperties`, mirrored every table in the landing zone |
| `source`, `source.type`, `target`, `target.type` | Each one left out was refused on create |
| `target.typeProperties` | A create without it was accepted. After the start the status was `Stopped`, with an error that names it as missing |
| `target.type` is `MountedRelationalDatabase` | Another value was accepted on create. Mirroring stayed in `Starting` and never ran. It stopped only after an update set the right value |
| `source.type` values | Twelve of the listed types were accepted on create, and `SAP` once it had `subType`. A type outside the list was refused |
| `mountedTables` selects tables | A table in the landing zone that was not listed was not mirrored |
| `tableName`, and `source` and `typeProperties` of a table | A create without one was accepted, and the start was refused |
| `mountedTables` on an update | While mirroring ran, a table added to the list was mirrored. A table taken off it left the SQL endpoint, and its folder was removed |
| `defaultSchema` on an update | Once mirroring was stopped the change was accepted. After the next start the tables were in the new schemas |
| `database` on an update | Adding one to a running open mirror was refused with `InvalidPropertyChangeInMirroringDefinition` |
| `landingZone.type` | An `SAP` file with a landing zone but no `type` in it was refused |
| `retentionInDays` and `enableDeltaChangeDataFeed` | Both reached the Delta tables: a retention of 3 days gave 72 hours, and the change data feed was on |

### Not tested

- Mirroring from any source but open mirroring. It needs a connection to a real source of that type, and none was available.
- `database` as a requirement of `Snowflake` and `CosmosDb`. Fabric checks access to the connection first. It needs a connection of each type.
- `externalStorages`: that its `type`, `typeProperties` and `connection` are required, whether other values of `type` than `AmazonS3` exist, and a run with it. The entry takes the source's word. An update that left each one out was accepted while mirroring was not started, and a start is refused for the missing source connection. It needs a Snowflake connection and a storage connection.
- `landingZone`: that its `typeProperties` and `connection` are required, and `workspaceId`, `artifactId` and `rootFolder`. Other values of `type` than `Lakehouse`. The entry takes the source's word. An update that left out `typeProperties` or `connection`, or gave a made-up `type`, was accepted while mirroring was stopped. An `SAP` item without `landingZone` was accepted and reached `Running`, with no table. It needs an SAP source and a connection to the landing zone.
- What `schemaName` holds for a source without schemas other than open mirroring, such as Cosmos DB. It needs that connection.
- A change of `connection` on an update, and of a `database` that is in use. The error for the other changes names the connection too. It needs two connections.

## Decisions

- `mirroring.json` stays `required`. A create with no part was refused. One with the same content under another file name was accepted and stored as `mirroring.json`; the entry gives the documented name.
- `format` stays `required` with the value `Delta`. Open mirroring ran without it and with another value, and a Delta log was found in the mirrored table each time. The other source types could not be tested, and the source requires it.
- `.platform` is left out. The article says it is not required, and no create or update needed it.
- The default of `retentionInDays`, 7 days, is left out: a client need not know it to send a correct definition.
- `isDistributedMode` and `enableMultiNodePartitions`, which Fabric adds to the stored file, are left out: they are not in the source, and no create or update needed them.
- The access the source server's managed identity needs is left out. It is set up before mirroring starts and is not part of the definition.
- No value is given for `definition.format`. None was needed, and a made-up one was refused with `InvalidDefinitionFormat`. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
