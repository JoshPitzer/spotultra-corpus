# Item definition 15: eventstream

## Source

- [Eventstream definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/eventstream-definition): the parts, the four arrays of `eventstream.json`, and the members of `eventstreamProperties.json`.
- [Eventstream REST API](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/eventstream-rest-api): the members of a source, stream, operator and destination, `id` on an update, and the settings of an Eventhouse destination.
- [API template](https://github.com/microsoft/fabric-event-streams/blob/main/API%20Templates/eventstream-definition.json) in Microsoft's fabric-event-streams: the settings of each operator and destination type.
- [Create Eventstream item with definition](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/api-create-with-definition) and [Update Eventstream definition](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/api-update-eventstream-definition): samples only.
- [Eventhouse direct ingestion destination](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/api-kusto-pull-destination): the `DirectIngestion` settings.
- `tools/sources/authoring/eventstream/actions/topology.json` (spec copy): the topology as the service returns it, and the type names.

## Service behaviour

Tested from 2026-12-23 to 2026-12-24 (UTC) in a development tenant, with creates and updates that differed in one setting. "Refused" is an error on the request or a failed long-running operation. "Rows" means that events were counted in the destination table.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `compatibilityLevel` is required, 1.0 or 1.1 | In every sample and in no table. Without it a create was refused. 1.0 and 1.1 were accepted and stored as sent, 1.2 was refused. An update from 1.0 to 1.1 was refused. On 1.1 a filter, a GroupBy, SQL operators and Lakehouse, `ProcessedIngestion` and `DirectIngestion` destinations got rows, as on 1.0 |
| `itemId` of an Eventhouse destination is the KQL database's | The direct ingestion page gives the eventhouse's ID. With that ID `ProcessedIngestion` was refused, and `DirectIngestion` was accepted but the destination failed because the item is not a database. With the database's ID both got rows |
| `DirectIngestion` without `connectionName` and `mappingRuleName` ingests nothing | As the REST API page warns. The create succeeded, the destination showed `Warning` with no error, and its table stayed empty for over two hours, while a correct one filled. With only one of the two, the create was refused |
| `tableName` is needed with `DirectIngestion` | The REST API page leaves it out. Without it the create was refused |
| The table and the mapping must exist for `DirectIngestion` | With either missing, the create succeeded and the destination failed |
| `connectionName` is new, and at most 40 characters | 41 characters were refused. A name in use was accepted and the destination failed |
| `DirectIngestion` reads only a stream | Fed by an operator it was refused with an unclear error. Fed by a `DefaultStream` or a `DerivedStream` it got rows |
| `inputSerialization` is required for Lakehouse, Activator and `ProcessedIngestion` | The spec copy marks it optional. Without it each was refused |
| Its `type` is the format of the events | Not in the source. On the JSON events of SampleData, a Lakehouse and a `ProcessedIngestion` destination with Json and `{}` got rows. With Csv, and with Avro, both kinds showed `Running` without an error, and neither table was made while the Json ones filled |
| SQL reads exactly one stream | Not in the source. Fed by two streams, on 1.0 and on 1.1, or by an operator, it was refused |
| No destination follows a `DerivedStream` that SQL feeds | Not in the source. It was refused. The `DerivedStream` alone was accepted, with `INTO` its name |
| An operator's name has 3 to 64 characters | Not in the source. One character was refused, with a message that gives a minimum of more than 3 and a maximum of 64. Three were accepted |
| `inputNodes` is required in a stream | The REST API page calls it optional. Without it a create was refused |
| `operators` and `destinations` are optional | The article requires all four arrays. Creates without either succeeded |
| With sources, exactly one `DefaultStream` | None, or two, was refused. So was a `DefaultStream` without sources |
| Names are unique in the whole file | Two sources, streams, operators or destinations with one name were refused, and so was a source named as a stream |
| The names of source types | The service refused `FabricCapacityUtilizationEvents`, which the REST API page lists. It recognised all 40 names of the spec copy |
| The names of destination types | It recognised the six of the spec copy, and refused `Reflex`, which the article uses |
| `aggregateFunction`, `operatorType` | The spec copy has `aggregationFunction`, and the REST API page has `operator` in a filter. Both were refused |
| `column` of Expand is an object | The template and the spec copy show an array, which was refused |
| `columnPathSegments` holds `{field}` objects | Strings, as in the spec copy, were refused. `columnPath`, as on the REST API page, was accepted and dropped: the stored condition names only the column. With the objects, two opposite filters on a nested value of the weather data passed every event and none |
| `inputSchemas` on the operators that feed a Union | Not in the source as a need. Two filters into a Union were refused without it. With the name and type of each column the Union got rows |
| SQL writes `INTO` the destination's name | Without `INTO` it was refused |
| Without its stored `id`, a source or destination is replaced | The REST API page says `id` is required on an update. Updates without it were accepted, and gave every source and destination a new `id`, even when nothing else changed. A `DirectIngestion` destination then failed because its connection name was in use, and its table stopped filling. With the stored `id` both kept it, and an invented `id` was stored as sent. A new destination was added without one |
| `eventstreamProperties.json` can be sent alone, and what is left out is kept | Not in the source. Sent alone it changed the retention and left the topology. A throughput level left out was kept, a retention left out was kept, and so were both settings when the file was left out |
| `eventThroughputLevel` can only be raised | Not in the source. An update from High to Medium was refused, one from Low to Medium was stored |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `eventstream.json` is the only part a create needs | Created with it alone. A create with only `eventstreamProperties.json` was refused |
| `name`, `type` and `properties` are required | Leaving out any of the three in a source, stream, operator or destination was refused |
| `inputNodes` is required in operators and destinations | Without it each was refused |
| A `DerivedStream` reads an operator | Fed by a stream it was refused |
| A destination reads a stream or an operator | Both got rows. Fed by a source it was refused |
| Unknown type names | An invented source, stream, operator and serialization type, sample data type and `dataIngestionMode` were each refused |
| SampleData needs `type` | Refused without it. A stream of Bicycles ran. The service recognised the other five names |
| RealTimeWeather and CustomEndpoint | Weather with a latitude and longitude got rows. A custom endpoint was accepted as source and as destination with `{}` |
| Every operator type | Filter, GroupBy, Aggregate, ManageFields, Join, SQL and Union got rows. ManageFields passed on only the columns it lists. Expand was accepted, also without `ignoreMissingOrEmpty` |
| SQL queries | On one stream, a tumbling window, a running sum, a join of the stream with itself, a union, a cast and an array expanded with `GetArrayElements` each got rows |
| Filter and GroupBy values | The 16 names of `operatorType` in the spec copy were accepted, those that test for null or empty without `value`, and an invented one was refused. IsNull, IsNotNull and DoesNotContain got rows. Count, Maximum and Minimum got rows, with a window in minutes. A Bit value of "0" matched false |
| Lakehouse | Rows arrived with and without `schema`, `minimumRows` and `maximumDurationInSeconds`. In a lakehouse with schemas, `schema` left out was stored as `dbo`. Each table was created. Without `workspaceId`, `itemId` or `deltaTable` the create was refused |
| `ProcessedIngestion` | It created each table. Without `databaseName`, `tableName` or `dataIngestionMode` the create was refused |
| Eventhouse and Activator need `workspaceId` and `itemId` | Without either, `ProcessedIngestion`, `DirectIngestion` and Activator were refused |
| Activator | The destination ran |
| `properties` of `inputSerialization` | Without it, a `DerivedStream`, a Lakehouse and a `ProcessedIngestion` destination were refused. `{}` was enough for Json. On a `DerivedStream`, Json and Avro with `{}` and Csv with `fieldDelimiter` got rows, and Csv without `fieldDelimiter` was refused |
| `retentionTimeInDays` is 1 to 90 | 3, 5 and 90 were accepted, 0 and 91 refused |
| `eventThroughputLevel` | Low, Medium and High were accepted, and Low is what a create without the file stores. An invented value was refused |
| An update replaces the topology | An operator, stream and destination left out were removed |

### Not tested

- Every source type except SampleData, RealTimeWeather and CustomEndpoint: only the name was checked. The Azure, AWS, Google, Confluent, database, Kafka, MQTT, HTTP and Solace types need an external service and a connection. The Fabric event types, change feeds, reference lakehouse, business events, Cribl, SAP and custom connector types need the item, event or service they read.
- Events sent through a custom endpoint, in or out. This needs a client that holds the endpoint's key.
- `Notebook` and `BusinessEvents` destinations: only the names were checked. The first starts a Spark session that keeps running. The second needs an event schema set with a business event type.
- Rows from Expand. The sample sources have no array column and SQL cannot feed it through a stream to a destination, so this needs an external source or a custom endpoint.
- Whether an Activator received the events. Its destination ran, but its content was not read.
- A Csv or Avro destination on events of that format. This needs an external source or a custom endpoint.
- Join types except Inner, window types except Tumbling, FunctionCall in ManageFields, and the advanced settings of SQL.
- A filter on a DateTime value. A bare value was refused as a syntax error, one in single quotes was accepted but passed no rows on a text column.
- What `compatibilityLevel` 1.1 adds.

## Decisions

- `.platform` is left out. The direct ingestion page calls it required, the article optional. No create or update needed it.
- The settings and names of the other source types are left out: they are not tested, and without its settings a name does not let a client send one. The spec copy lists both.
- The settings of a `CustomStreamConnector` source, `ClassName` and `value.converter` among them, are left out for the same reason. They were not tested: running one needs a connection.
- `definition.format` is not mentioned. The article names none, and no request needed it. An invented value was refused with `InvalidDefinitionFormat`. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
- The operators other than Filter and SQL stay in the entry: SQL reads one stream, so it cannot replace Join or Union.
- `minimumRows`, `maximumDurationInSeconds`, `encoding`, `ignoreMissingOrEmpty`, `expressionType` and `inputSchemas` elsewhere than before a Union are left out: everything tested worked without them.
- `properties` of a stream is given as `{}`. A `DerivedStream` with `{}` was stored with Json and got rows.
- `inputNodes` of a `DefaultStream` names its sources, as the source shows. The service does not check it: an empty list and a name that does not exist were accepted, and with an empty list the events still arrived.
- `id` of a stream is left out. A stream kept its `id` on updates that did not send it.
- `logEventstreamActivity` is left out. Fabric returned it in `eventstreamProperties.json` for some eventstreams, though no request sent it, and no page describes it.
- `eventstream.json` is marked `required_on` create: an update can send `eventstreamProperties.json` alone.
