---
plane: Fabric
spotultra_id: "301"
operation_id: Topology_GetEventstreamTopology
capability: eventstream/topology/get-topology
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 301 — Topology_GetEventstreamTopology

## Spec source

`tools/sources/authoring/eventstream/actions/topology.json` — the operation located by `"x-spotultra-spotultra-id": "301"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/topology.json` (spec record)

"Returns the topology of the specified eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology"]["get"].summary`)
Permissions: "The caller must have read permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology"]["get"].description`)
Errors: `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code ItemNotFound ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology"]["get"].responses.default.description`)).
Node types: `source.SourceType` lists 40 source types, from AmazonKinesis to SolacePubSub, including BusinessEvents, Cribl, CustomStreamConnector, FabricCapacityOperationEvents, LakehouseChangeFeed, MirroredDatabaseChangeFeed, OracleDBCDC, ReferenceLakehouse and SAPDatasphere; `destination.DestinationType` lists Activator, CustomEndpoint, Eventhouse, Lakehouse, Notebook and BusinessEvents; `stream.StreamType` lists DefaultStream and DerivedStream; and `operator.Operator` lists the operator types Filter, Join, ManageFields, Aggregate, GroupBy, Union, Expand and SQL. Each source, destination, stream and operator response requires its own type-specific `properties`.
"Additional SourceType types may be added over time." (`definitions["source.SourceType"].description`)
"Additional destination types may be added over time." (`definitions["destination.DestinationType"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/get-eventstream-topology

Required Delegated Scopes: Eventstream.Read.All, Eventstream.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All.
Microsoft Entra supported identities: User — Yes; Service Principal — Yes; Managed Identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology`, no request body.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `eventstreamId` (path, required, uuid) — the eventstream ID.
Response (200 OK, `EventstreamTopologyResponse`): `compatibilityLevel` (the version of the eventstream topology), `sources` (list of configured sources), `destinations` (list of configured destinations), `streams` (list of default and derived streams), `operators` (list of operators such as Filter, Join, Aggregate, GroupBy, ManageFields, Expand, Union, SQL).
Each source and destination entry includes an id, name, type, status, and — for destinations — input nodes; the source and destination types are listed under the spec record above.
Complete topology is returned in a single response; the documentation's sample response does not show pagination fields for this operation.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[sources].items.members[+properties.workspaceId]`
- `response.variants[200].members[sources].items.members[+properties.itemId]`
- `response.variants[200].members[sources].items.members[+properties.businessEventTypeIds]`
- `response.variants[200].members[sources].items.members[+properties.filters]`
- `response.variants[200].members[sources].items.members[+properties]`
- `response.variants[200].members[sources].items.members[+properties.dataConnectionId]`
- `response.variants[200].members[sources].items.members[+properties.configurations]`
- `response.variants[200].members[sources].items.members[+properties.eventScope]`
- `response.variants[200].members[sources].items.members[+properties.capacityId]`
- `response.variants[200].members[sources].items.members[+properties.includedEventTypes]`
- `response.variants[200].members[sources].items.members[+properties.tableNames]`
- `response.variants[200].members[sources].items.members[+properties.absoluteOneLakePath]`
- `response.variants[200].members[sources].items.members[+properties.referencedColumns]`
- `response.variants[200].members[sources].items.members[+properties.refreshRate]`
- `response.variants[200].members[destinations].items.members[+properties.workspaceId]`
- `response.variants[200].members[destinations].items.members[+properties.itemId]`
- `response.variants[200].members[destinations].items.members[+properties.businessEventTypeId]`
- `response.variants[200].members[destinations].items.members[+properties.inputSerialization.type]`
- `response.variants[200].discriminators`

## Service behaviour

The spec copy described the column of an Expand operator as a list, and the path segments of a nested column as texts. On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, this operation returned one column object for an Expand operator, and for a nested column in a Filter condition a list of objects that each hold the name of one field. The spec copy and the contract now describe what was returned. Path segments were seen only in Filter conditions; the other operators use the same column reference.

The spec copy named the function of an aggregation `aggregationFunction`. In the same tests this operation returned `aggregateFunction`, which is also the only name a create accepted ([item 15](../../items/definition/15/evidence.md)). The spec copy and the contract now use that name.

The source marks `advancedSettings` of an SQL operator and `offset` of a GroupBy window as optional and does not mention null. One topology returned both as null: `advancedSettings` in each of its seven SQL operators, and `offset` in its one GroupBy operator, a tumbling window. The spec copy and the contract now accept null there, and for `offset` of a hopping window, which has the same path in the contract. No null was seen for `duration`, `hopSize`, `maxDuration` or `timeout`, which the source requires.

An aggregation of a GroupBy operator has no `duration`; only one of an Aggregate operator does. The contract describes both under one path, so `duration` is not always present there.
