# Item definition 5: cosmos-db-database

## Source

- [Cosmos DB Database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/cosmosdb-database-definition): the parts, the members and their allowed values.
- [CosmosDB 2.0.0 schema](https://developer.microsoft.com/json-schemas/fabric/item/CosmosDB/definition/CosmosDB/2.0.0/schema.json), which the article names as the value of `$schema`: the members and their form. It lists no allowed values.
- [Indexing policies in Cosmos DB in Fabric](https://learn.microsoft.com/fabric/database/cosmos-db/indexing-policies): the path rules, the indexing modes and the limits of a vector index.
- [Time to live in Cosmos DB in Fabric](https://learn.microsoft.com/fabric/database/cosmos-db/time-to-live): the unit and special values of `defaultTtl`.
- [Limitations of Cosmos DB in Fabric](https://learn.microsoft.com/fabric/database/cosmos-db/limitations): the lowest and highest throughput, and that stored procedures are not supported.
- [Configure a container in Cosmos DB in Fabric](https://learn.microsoft.com/fabric/database/cosmos-db/how-to-configure-container): what it says cannot change after creation.

## Service behaviour

Tested on 2026-12-24 (UTC) in a development tenant, with creates and updates that differed in one setting. What was accepted was read back, except the vector index with 505 dimensions, which Fabric only listed as processed. Most containers were added to a database by an update. Fabric refuses a member it cannot read with `InvalidContent`, and a container Cosmos DB does not accept with `ContainerOperationFailure`, which names the container and never the reason.

From one point on, two databases gave that answer to every change, an unchanged container included, probably because the capacity was overloaded. Their refusals from then on are not counted. Every refusal the entry rests on that could have been affected was repeated in another database, with correct changes and a correct new container accepted around it.

A container written from the entry alone, with every setting it describes, was accepted and read back whole. Fabric only added its own defaults. The full definition of a database, sent back as it was read, was accepted too.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| A container left out of an update stays | The specification says an update overrides the definition. A container left out was still there with its document. Leaving out `containers`, or sending `[]`, changed nothing |
| A setting left out of an update returns to its default | Not in the source. `defaultTtl`, the vector policy and index, the full text policy and index, `computedProperties`, `geospatialConfig` and a custom `indexingPolicy` all went back to the default |
| `partitionKey` and `uniqueKeyPolicy` on an update | The page on configuring a container says the partition key cannot change, and nothing on unique keys. A changed `partitionKey` was refused, and so was leaving it out. A `uniqueKeyPolicy` was accepted when sent as it was, and refused when added, changed or left out |
| `vectorEmbeddings` on an update | Microsoft's pages call the vector and full text policies immutable. Both policies and their indexes could be added to an existing container and removed. For a vector path, changing `dimensions` or `dataType` was refused, and changing `distanceFunction` was accepted |
| `options` is required | Without it, or without `autoscaleSettings`, a new container was accepted with 5000 RU/s, five times the minimum. An update of a container without `options` was refused, for a reason not known |
| `maxThroughput` is a multiple of 1000 | The step is not in the source. 500 and 1500 were refused, 1000 and 2000 accepted, also as a change |
| `defaultTtl` is not 0 | 0 and -2 were refused. -1 and 5 were accepted |
| `indexingMode` is `consistent` or `none` | The article also lists `lazy`. Fabric accepted it and stored `Consistent`. The case does not matter: Fabric returns `Consistent` and `None`, and accepted both back. So the entry gives no closed list |
| `none` needs `automatic` false and no included path | Not in the source. It was refused with `automatic` true and with `/*` included |
| Every member of `indexingPolicy` can be left out | The article and the schema require them. Fabric stored the defaults |
| `indexes` is not in the entry | Required in both sources. Fabric accepted a path without it, and stored an empty list when one was sent |
| `spatialIndexes` | The sources show no `boundingBox`. With `Geometry`, an index was refused without one and accepted with it. A list with only `Point` was stored as all four types |
| `vectorIndexes[].type` | The article names it `types`. Fabric ignored `types` and stored `flat`, also when it said `diskANN` |
| `dataType` has no `float16` | The article lists it. Fabric refused it |
| `version` 2 for `MultiHash` | Not in the source. Version 1 was refused |
| `en` is refused as a language | Not in the source. `en-US`, `fr-FR`, `de-DE` and `es-ES` were accepted |
| `definition.format` | The article names none. `CosmosDB` was refused with `InvalidDefinitionFormat` |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `$schema` | A create without it was refused, and an update with version 1.0.0 |
| `id`, `partitionKey` and its `paths` | Each was refused when left out. A path without its leading slash was refused |
| `Hash` and `MultiHash` | `Hash` was refused with two paths, `MultiHash` with four. `MultiHash` was accepted with one, two and three |
| Index paths | `/a/?` and paths such as `/a/*` were accepted in both lists. `/a` was refused in both. `/*` was accepted in either list, and refused when in neither |
| Composite paths | Accepted as `/a`. Refused with `/?`, with `/*`, and with one path only |
| `none` with `defaultTtl` | Refused |
| Vector and full text indexes | Refused without the policy, and with a path the policy lacks |
| Vector limits | `flat` was accepted with 505 dimensions and refused with 506, `diskANN` accepted with 4096 and refused with 4097, `quantizedFlat` accepted with 4096 |
| `values` of `dataType` and `distanceFunction`, and the three index types | Each was accepted and stored, and one other value refused |
| Unique key paths | `/sku` was accepted, `sku` and `/sku/*` refused |
| Computed properties | Accepted with `SELECT VALUE`, refused without `VALUE` and without `query` |

### Not tested

- That `defaultTtl` counts in seconds, and that items expire. It rests on the time to live page. It needs a query on a container that has it, which the load on the capacity did not allow.
- The documents of a container after its settings changed. They were read only after the update that left the other container out.
- The highest `maxThroughput`. The limitations page gives 50000. The permission settings of the test session blocked the test, so the entry gives no limit.
- Queries that use the indexes.

## Decisions

- `.platform` is left out. The article marks it as optional, and no create or update needed it.
- The part keeps its name from the article, though Fabric also accepted and applied one named `database.json`.
- `version` is required in the entry, though Fabric accepted a container without it: it stored none, and `MultiHash` needs 2.
- `containers` is required in the entry, though Fabric accepted an update without it: such an update changes nothing.
- Short objects are described in a note instead of `members`, to keep the entry small.
- Left out: `conflictResolutionPolicy`, whose default is the only useful one, since `Custom` needs stored procedures, which Fabric does not support; `systemKey`; and the tuning members of `vectorIndexes`, which were accepted but are not needed. Fabric fills in the first and the last.
