---
plane: Fabric
spotultra_id: "297"
operation_id: Topology_GetEventstreamSource
capability: eventstream/sources/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 297 — Topology_GetEventstreamSource

## Spec source

`tools/sources/authoring/eventstream/actions/sources.json` — the operation located by `"x-spotultra-spotultra-id": "297"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/sources.json` (spec record)

"Returns the specified source of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"]["get"].summary`)
"Permissions: The caller must have *read* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"]["get"].description`)
"Required Delegated Scopes: Eventstream.Read.All or Eventstream.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"]["get"].description`)
URI parameters: `sourceId` — "The source ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"]["get"].parameters[2].description`); `eventstreamId`; `workspaceId` (all path, required, uuid).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"]["get"].responses.default.description`)
"A Business Events source response. Source-data preview and source-level pause/resume are not supported." (`definitions["source.BusinessEventsSourceResponse"].description`)
Source types: `source.SourceType` lists 40 values — AmazonKinesis, AmazonMSKKafka, ApacheKafka, AzureBlobStorageEvents, AzureCosmosDBCDC, AzureDataExplorer, AzureEventGridNamespace, AzureEventHub, AzureEventHubExtended, AzureIoTHub, AzureIoTHubExtended, AzureSQLDBCDC, AzureSQLMIDBCDC, AzureServiceBus, BusinessEvents, ConfluentCloud, Cribl, CustomEndpoint, CustomStreamConnector, FabricAnomalyDetectionEvents, FabricCapacityOperationEvents, FabricCapacityOverviewEvents, FabricJobEvents, FabricOneLakeEvents, FabricWorkspaceItemEvents, GooglePubSub, Http, LakehouseChangeFeed, MirroredDatabaseChangeFeed, MongoDBCDC, Mqtt, MySQLCDC, OracleDBCDC, PostgreSQLCDC, RealTimeWeather, ReferenceLakehouse, SAPDatasphere, SQLServerOnVMDBCDC, SampleData and SolacePubSub — and says "Additional SourceType types may be added over time." (`definitions["source.SourceType"].description`) Each `…SourceResponse` requires its own `properties`, defined per type.

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/get-eventstream-source

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}`
200 OK response is a `SourceResponse` discriminated by `type` (the source types are listed under the spec record above), with common fields including `id`, `name`, `type`, `inputSchemas`, `status`, and `error`.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+properties.workspaceId]`
- `response.variants[200].members[+properties.itemId]`
- `response.variants[200].members[+properties.businessEventTypeIds]`
- `response.variants[200].members[+properties.filters]`
- `response.variants[200].members[+properties]`
- `response.variants[200].members[+properties.dataConnectionId]`
- `response.variants[200].members[+properties.configurations]`
- `response.variants[200].members[+properties.eventScope]`
- `response.variants[200].members[+properties.capacityId]`
- `response.variants[200].members[+properties.includedEventTypes]`
- `response.variants[200].members[+properties.tableNames]`
- `response.variants[200].members[+properties.absoluteOneLakePath]`
- `response.variants[200].members[+properties.referencedColumns]`
- `response.variants[200].members[+properties.refreshRate]`
- `response.variants[200].discriminators`

`operatorType` and `key` of an entry in `properties.filters` are not always present in the contract. The source requires them only for a BusinessEvents source; for the other source types it calls an entry an Event Grid filter and lists no members.
