---
plane: Fabric
spotultra_id: "226"
operation_id: Items_UpdateDataflowDefinition
capability: dataflows/dataflow-definition/update
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 226 — Items_UpdateDataflowDefinition

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-definition.json` — the operation located by `"x-spotultra-spotultra-id": "226"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-definition.json` (spec record)

"Overrides the definition for the specified Dataflow. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].description`)
"Updating the Dataflow's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the dataflow." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Dataflow.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition`, with an optional `updateMetadata` boolean query parameter: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].parameters[2].description`)
Responses: 200 OK means "Request completed successfully" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].responses["200"].description`); 202 Accepted means "Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation; 429 Too Many Requests indicates the service rate limit was exceeded, with a `Retry-After` header; other status codes include the common errors `OperationNotSupportedForItem` and `CorruptedPayload` ("The provided payload is corrupted" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/update-dataflow-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body: an `UpdateDataflowDefinitionRequest` with a required `definition` (a `DataflowDefinition` object of `format` and `parts`, each part having `path`, `payload`, and `payloadType`).
`POST /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition` takes an optional boolean `updateMetadata` query parameter and a required body whose required `definition.parts` array holds parts with string members `path`, `payload` and `payloadType`, where `payloadType` can only be `InlineBase64` (a Base64-encoded payload); it answers `200` or `202`. The parts in the documented request are `queryMetadata.json`, `mashup.pq`, a mapping data flow `.mdf` file and `.platform`.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, an update with only `queryMetadata.json` kept the stored `mashup.pq`. Settings left out of the metadata were gone. After an update without a stored `.mdf` file that `mashup.pq` still declared, reading the definition was refused with 400, as after a create without that file. An update with only `mashup.pq` was refused with 400, and the definition was unchanged.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
