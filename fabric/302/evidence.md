---
plane: Fabric
spotultra_id: "302"
operation_id: Items_UpdateEventstreamDefinition
capability: eventstream/eventstream/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 302 — Items_UpdateEventstreamDefinition

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "302"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Updates the definition of a specified eventstream. The update overrides the current definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition"]["post"].description`)
"Updating the eventstream definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition"]["post"].description`)
"## Permissions — The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition"]["post"].description`)
"## Required Delegated Scopes — Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/update-eventstream-definition

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
`updateMetadata` (boolean query parameter) decides whether item metadata supplied in a `.platform` file within the definition is applied: `true` updates the item's metadata from that file, `false` leaves the metadata untouched.
Request body: the required `definition` member (`EventstreamDefinition`) carries the eventstream's public definition object.
`200 OK` is returned on success.
`202 Accepted` means the update has been accepted and is still running; the response carries `Location`, `x-ms-operation-id` and `Retry-After` headers.
Common error codes on other status codes: `OperationNotSupportedForItem` (the requested item does not support the operation) and `CorruptedPayload` (the supplied payload is corrupted).

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates without the properties file kept the stored retention and throughput, and an update with only the properties file kept the topology. An operator, a derived stream and a destination left out of `eventstream.json` were gone. Sources and destinations sent again without an ID got new ones; after that a DirectIngestion destination failed with `DataConnectionAlreadyExists` and its table stopped filling.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
