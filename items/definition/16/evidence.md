# Item definition 16: graph-model

## Source

- [Graph Model definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-model-definition): the four parts, that each is required, their members, and a sample of each.
- [Create Graph Model](https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/create-graph-model), [Update Graph Model Definition](https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/update-graph-model-definition) and [Get Graph Model Definition](https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/get-graph-model-definition): the part paths with their `.json` extension, in the samples.
- The JSON schemas for [graphDefinition 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphIndex/definition/graphDefinition/1.0.0/schema.json), [graphType 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphIndex/definition/graphType/1.0.0/schema.json), [stylingConfiguration 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphIndex/definition/stylingConfiguration/1.0.0/schema.json), [dataSources 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphIndex/definition/dataSources/1.0.0/schema.json) and [dataSources 1.1.0](https://developer.microsoft.com/json-schemas/fabric/item/graphIndex/definition/dataSources/1.1.0/schema.json): the members they require. The service does not enforce them as written.
- [Current limitations of graph](https://learn.microsoft.com/fabric/graph/limitations): the property value types, the column types they load from and the data sources.
- [GQL graph types](https://learn.microsoft.com/fabric/graph/gql-graph-types) and [Design a graph schema](https://learn.microsoft.com/fabric/graph/design-graph-schema): rules on property names, edge types and key columns that the definition article leaves out. Read in search extracts only.

## Service behaviour

Tested on 2026-12-23 to 2026-12-25 (UTC) in a development tenant, with creates and updates of graph models over small invented lakehouse tables: two node types, one with a key of two columns, and an edge type. Each definition differed from a working one in one thing. Exceptions: the property type names were sent together, each on its own property, and Fabric named the ones it refused. Where a model loaded, the result is what a query of the graph returned, not only the status of the load.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| A create or update starts the load, which can fail on its own | Not in the source. A Refresh job started without being asked for after creates and after updates that changed the mapping, and not after an update that changed only the layout. Several definitions were accepted and then failed to load, or loaded nothing with the job reported as completed |
| New types are filled from a new table, not from a loaded one | Not in the source. An update that added a node type and an edge type on a table the graph had not loaded filled both with its own load. Another update kept a loaded graph's types and tables and added four node types and two edge types, one of them plain and valid. Its load completed with no nodes or edges for any of them. A new graph from the same files loaded them all. In an earlier such update, an added edge type had no edges either. On a smaller graph the same happened, and a refresh on demand did not fill the added types. A later update that sent the same types without one property of an existing type filled them. The entry does not advise that, because it costs a property |
| Part paths end in `.json` | The article's table leaves the extension out. Without it the create succeeded, every part was ignored and the model was empty |
| `$schema` is not in the entry | The article's samples and the schemas have it. A model created with none in any part loaded in full. Fabric added it to three parts and stored `dataSources.json` without it. A version that does not exist was accepted in `graphType.json` |
| `path` is a full `abfss://` path | The article's sample does this under `$schema` 1.1.0. Fabric refused that pair with `GraphDataSourcePathInvalid`. The same path was accepted with 1.0.0 and without `$schema` |
| A warehouse as source | The limitations page does not name warehouses. A graph on two warehouse tables, with the path `Tables/dbo/{table}`, loaded every node and edge |
| A table must exist | Not in the source. An update with a `path` to a table that does not exist was refused with `ModelValidationError`, `DataSourceSchemaFetchFailed`, which names the data source. No load started |
| `path` takes IDs | A path with workspace and item names was refused with `GraphDataSourcePathInvalid` |
| Tables with and without a schema are not mixed | Not in the source. With one of three tables from a lakehouse with schemas and the others from one without, the nodes loaded, the job completed and the edge type was missing from the graph. This was so for a node table and for the edge table. All three with a schema, and all three without from two lakehouses, loaded every edge |
| `stylingConfiguration.json` can be `{}` | The schema requires its members. A model with `{}` was created and loaded. The part itself is required |
| `filter` stands on node and edge tables | The article's table puts it on a property mapping, its sample on the tables, and the schema nowhere. On both kinds of table it selected the right rows. On a mapping it was accepted and ignored |
| `operator` | The source has no list. `Equal`, `GreaterThan`, `LessThan`, `Contains` and `In` selected the right rows. Refused with `ModelValidationError`: `NotEqual`, `NotEquals`, `NotEqualTo`, `GreaterThanOrEqual`, `GreaterThanOrEqualTo`, `LessThanOrEqual`, `LessThanOrEqualTo`, `NotContains`, `StartsWith`, `EndsWith`, `NotIn`, `IsNull`, `IsNotNull` |
| `columnName` is not checked | A filter on an unknown column was accepted, the job completed and no nodes were loaded. An unknown `sourceColumn` was refused |
| Property `type` | The definition article has no list. The limitations page also lists `DOUBLE`, `INT64` and `FLOAT64`, which a definition was refused with. `STRING`, `INT`, `FLOAT`, `BOOLEAN` and `DATETIME` loaded, and so did `ZONED DATETIME`. `BIGINT`, `LONG`, `DOUBLE`, `DATE`, `DECIMAL` and `TIMESTAMP` were refused with `InvalidPropertyType`. `INT64`, `FLOAT64` and `BOOL` were refused with `FeatureNotImplemented`, which names the first forms instead. Array columns have no type: that message also offers `LIST<INT64>`, but it was refused as not enabled, and `LIST<STRING>` with `InvalidPropertyType` |
| Values are converted to `type` | Not in the source. `INT` loaded from integer and long columns, `FLOAT` from double and decimal, though the limitations page does not list decimal, `DATETIME` from timestamp and date. `STRING` on a long column gave the digits as text, `FLOAT` on an integer column the same numbers, and `INT` on a double column cut 250.5 to 250. With `INT` on a column of country names, the job completed and no nodes of that type were loaded |
| A property name used with two types | The GQL page calls such a graph type invalid. Two node types with a property of the same name, one `INT` and one `STRING` and both keys, loaded every node and edge |
| `propertyMappings` is required on a node table | The schema lets it be left out. Without it on a type of six properties, the job completed and the nodes had no properties to query. Two loads with a type whose one property was the unmapped key failed with `SystemError2002`; the same graph without that type loaded. Without the key property alone, the job completed and no nodes were loaded. Another property left unmapped was null |
| The key columns are required | The schema lets them be left out. Without `sourceNodeKeyColumns`, without `destinationNodeKeyColumns`, or with one of two destination columns, the load failed with `UserError3010`, which says their number must equal that of the node's key |
| Key columns may have another type | The design page says edge creation then fails. A text column with "1" and "2" for an `INT` key loaded all eight edges |
| The key columns are in the order of `primaryKeyProperties` | Not in the source. With the two in the other order the model was accepted and no edges were loaded |
| One table for each node type and each edge type | Not in the source. A second node table for a node type, and a second edge table for an edge type, were refused with `DuplicatedDefinition` |
| `edgeTypes` and `edgeTables` can be left out | The schemas require them. A model without them loaded its nodes, as did one with both empty |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| All four parts are required | With any one left out, a create was refused with `GraphItemDefinitionIncomplete`. So was an update without `stylingConfiguration.json` |
| `DeltaTable` | Another `type` was refused, and so was a data source without `name`, `properties` or `path` |
| Names that tie the parts together | An unknown data source, property or type alias was refused with `NoSuchDataSourceName`, `NoSuchPropertyName` or `NoSuchTypeAlias` |
| Unique `name`, `id` and `alias` | The same data source name, node or edge table id, or node or edge type alias twice was refused |
| Required members of the node and edge tables, the mappings, the node and edge types and the properties | Each one left out was refused, except those in the table above. Without `nodeTypes` the update was refused because the tables and edge types named aliases that did not exist |
| `labels` | An empty list on a node type was refused. Both labels of a node type with two were loaded |
| `primaryKeyProperties` | A name that is not in `properties` was refused, and so was a node type without `properties`. An empty list was accepted and the load failed with `UserError3001` |
| Conditions | One without `operator`, `columnName` or `value` was refused |
| `value` | A string, a number, a boolean, a date-time as text, and arrays of strings and numbers with `In` selected the right rows |
| Groups | `and`, `or`, and an `or` inside an `and` selected the right rows. So did `operator` `AND` or `OR` with `filters` |
| Edge `properties` and `propertyMappings` can be left out | Every edge loaded |
| Keys and rows | Four rows with two key values became two nodes. Edge rows between the same two nodes each became an edge |
| An update replaces everything | A property and its mapping left out were gone. `{}` for `stylingConfiguration.json` erased the stored layout |
| Two edge types with one label between the same two node types | Accepted, and the load failed, as the GQL page says: duplicate edge type |
| Two edge types with one label to different node types | Loaded every edge of both |
| Tables in another workspace | A model in one workspace loaded tables from another |

### Not tested

- A request without `definition.format`, or with another value. The tool that sent the requests adds `json`, the contract's only value, to each. So `json` was accepted on every create and update above.
- A mirrored database's tables, which the limitations page names as a source.
- Every possible `operator`. The pages read have no list, so the entry names those that worked.
- How the portal shows a model whose layout is `{}`.

## Decisions

- `stylingConfiguration.json` is listed and not described: it holds only the look of the canvas, `{}` is enough, and an update can send back what was read.
- `dataSources` 1.1.0 with `itemReferences`, `referenceName` and a relative path was accepted, loaded and stored as sent. It is left out: the full path does the same with fewer members.
- The group form `operator` with `filters` is left out: `and` and `or` do the same.
- `ZONED DATETIME` is left out: `DATETIME` gives the same.
- `edgeIdMapping` is left out. It appears only in the schema, its use is not explained, and a column the table has was refused in it.
- `graphSettings.json` is left out. Neither the article nor the operations name it. Fabric returns it with every definition, kept it when an update left it out, and accepted it when it was sent back.
- `.platform` is left out. No create or update needed it.
- The size limit of 128 MB for all parts together is left out: it belongs to the request, not to a part. The create page states it.
