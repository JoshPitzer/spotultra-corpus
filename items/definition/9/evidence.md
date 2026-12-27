# Item definition 9: dataflow

## Source

- [Dataflow definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/dataflow-definition): the parts, which are required, and the members of `queryMetadata.json` and of an `.mdf` file.
- [Public APIs capabilities for Dataflow Gen2](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-public-apis): read for comparison. It gave the other part name, the publish step and the destination limit below.
- [Data destinations and managed settings](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings): how a destination is written in `mashup.pq`, used for the tests of a destination.

## Service behaviour

Tested on 2026-12-23, 2026-12-24, 2026-12-25 and 2026-12-27 (UTC) in a development tenant, with creates, updates and runs of dataflows that differed in one setting or part. Most queries held their own data, so that no connection was needed. Existing connections were used to read an Azure SQL database and to write to a warehouse. Each result is what Fabric answered or stored, how the run ended, or what a query of the dataflow returned.

A create checks little: most mistakes are accepted and show only in a run or when the definition is read back.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `queriesMetadata` is required | The source marks it as optional, and a create without it is accepted. The run then failed with `InvalidQueriesMetadata`, which says it must not be empty, and the query could not be read |
| `queryName` is the name of a query in `mashup.pq` | Not in the source. With another name, or an extra entry for a query that does not exist, the create was accepted and the run failed with `ModelBuilderEvaluationQueryNotFound` |
| A query left out can only be used by others | Not in the source. With two queries and only the second listed, the run completed and the second returned the right rows, computed from the first. A query of the first itself was refused, because the name was not found |
| `queryId` is any ID | Not in the source. Text that is not a GUID was accepted, and the dataflow ran |
| `mashup.pq` starts with `section Section1;` | Seen only in the source's example. Without it the create was accepted and the run failed with `ModelBuilderInvalidMashupError` |
| A source that needs credentials needs a connection | Not in the source. A query on a lakehouse without `connections` was accepted, and the run failed because credentials are required. The error named the data source by the kind `Lakehouse` and the path `Lakehouse`, as in the source's example |
| The `.mdf` file is tied to a query in `mashup.pq` | Seen only in the source's example. Without the query, or without its `ItemType` mark, the create was accepted and the file was dropped. With another file name than the query's, the definition could no longer be read. An entry in `queriesMetadata` was not needed to store the file |
| `connectionId` is JSON text with `ClusterId` and `DatasourceId` | Seen only in the source's example. With the `gatewayId` and the `id` that Fabric returns for the connection, a dataflow that reads an Azure SQL database ran. With the plain ID the run failed because credentials are required, and with `DatasourceId` alone a query of the dataflow failed for the same reason |
| `path` and `kind` of a connection are not in the entry | The source lists them. Without both, the run completed, and with two such connections a query returned the right rows. A warehouse destination was written with its connection given that way too. With both, equal to the path and type that Fabric returns for the connection, it ran too. With other values and the right ID, a query failed because credentials are required |
| A data destination works | The public APIs page says it cannot be set through a definition. A dataflow with one aimed at a warehouse, with its connection, ran, and the new table held the three rows. The destination had the kind `Manual`, a mapping for each column, a fixed schema and the update method `Replace`, and the query was staged. The same dataflow without a connection failed with a general error and wrote no table |
| A lakehouse as a data destination works | Tested on 2026-12-27 with a lakehouse without schemas and a connection of the type `Lakehouse`. A dataflow with one query, and one with two, ran, and each query filled its own new table with the right rows. The destination had the kind `Automatic`, and the queries were not staged. In an earlier test without a connection, the run failed with a general error and wrote no table |
| `definition.format` is left out | Fabric refused `JSON` on a create, an update and a read of the definition with `InvalidDefinitionFormat` |
| `parametric` is not in the entry | The source lists it. Fabric accepted it as true, and did not return it |
| `on_update` of `queryMetadata.json` | Not in the source. Settings left out were cleared |
| `on_update` of the `.mdf` file | Not in the source. After an update without the file the definition could no longer be read, as in a create without it |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `queryMetadata.json` is required | A create and an update with only `mashup.pq` were refused |
| `mashup.pq` is required on a create | A create without it was accepted, but the definition could not be read, because the file is empty. An update with only `queryMetadata.json` kept the stored file: it was read back, and a run used it |
| `formatVersion` is `202502` | Left out, or `202501`, was refused |
| `name`, `queryId` and `queryName` are required | Each left out was refused |
| The other settings can be left out | A dataflow with only the required ones ran, and its query returned the rows |
| The optional settings | A dataflow with all of them, except a gateway and a connection, ran, and Fabric returned those that differ from the default. Text for `allowFastCopy` was refused |
| `documentLocale` is a language code | Another text was accepted, and the run failed because the culture is not supported |
| `gatewayObjectId` is a gateway's ID | An unknown ID was accepted, and the run failed with `ModelBuilderEvaluationGatewayNotFoundErrorCode` |

### Also seen, not in the entry

- The key of an entry in `queriesMetadata` had no effect: with another key and the right `queryName` the dataflow ran, and the query returned the rows.
- A run straight after an update used the new definition. The public APIs page asks for a publish first; none was needed.
- With `computeEngineSettings` left out, Fabric stored `allowFastCopy` as false. The source gives true as its default.
- No limit of `maxConcurrency` was found: 0 and 100000 were stored, and the dataflow ran.
- Query groups are not checked: a `queryGroupId` without `queryGroups`, and a `parentId` of a group that does not exist, were accepted, and the dataflow ran. A group inside another was stored and ran too.
- A query with `loadEnabled` false, and one with `isHidden` true, could still be read by a query of the dataflow.
- A query group was accepted without an `id` and without a `name`.
- `dataflow-content.json`, the part on the public APIs page, was accepted, and Fabric turned it into `queryMetadata.json` and `mashup.pq`. In the form tested, without query metadata, its run failed with `InvalidQueriesMetadata`.
- A part with another name was refused.

### Not tested

- A connection through a gateway without `path` and `kind`. Only cloud connections were used.
- That a mapping data flow runs. Fabric does not check the file: without `name`, `properties`, `type`, `typeProperties` or `scriptLines`, or with another `type`, it was stored. The run completed even without `properties`, so a completed run says nothing about it. What is required in the file is the source's word. It was not run with connections for a source and a sink.
- Whether the flow runs without `sources`, `sinks` and `transformations`, or with names that differ from those in `scriptLines`, and `connection` in `externalReferences`, for the same reason. Fabric stored a file without the three lists, and one with another source name.
- A lakehouse with schemas as a destination.
- A working gateway. With an existing one the update was accepted, and the run failed because the gateway could not be reached.
- What `fastCombine` and `allowNativeQueries` change, which was not compared on a source with credentials, and `skipAutomaticTypeAndHeaderDetection`, which needs the editor in the portal. They were stored, and the dataflow ran with them.
- What `isHidden` and `loadEnabled` change in the portal and in staging.

## Decisions

- `.platform` is left out. No create or update needed it.
- `dataflow-content.json` is left out: Fabric returns the two parts of the entry instead.
- `mashup.pq` and the content of `scriptLines` are not described: the client designs them. The rules that tie `mashup.pq` to the other files stand on the parts they concern.
- `fastCombine` and `skipAutomaticTypeAndHeaderDetection` are left out: nothing failed without them, and their effect was not seen.
- `path` and `kind` are left out: no source or destination tested needed them, and a wrong value makes a right connection fail.
- How a destination is written is left out: it is part of `mashup.pq`, which the client designs. The entry says only that it needs a connection.
- The members of `sinks` are those of `sources` and are not written out again.
- `mashup.pq` is marked `required_on` create: an update keeps the stored file when it is left out.
