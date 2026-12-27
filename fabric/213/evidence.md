---
plane: Fabric
spotultra_id: "213"
operation_id: Items_UpdateDataPipelineDefinition
capability: data-factory/data-pipeline/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 213 — Items_UpdateDataPipelineDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "213"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Updating the DataPipeline's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/update-data-pipeline-definition

Overrides the definition for the specified data pipeline. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameters: `workspaceId`, `dataPipelineId` (both required). Optional query parameter: `updateMetadata` — when set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateDataPipelineDefinitionRequest`): `definition` (required) — a `DataPipelineDefinition` object made of `parts` (each with `path`, `payload`, and `payloadType`).
Responses: 200 OK means the update completed; 202 Accepted means the update is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error codes `OperationNotSupportedForItem` (operation not supported for requested item) and `CorruptedPayload` (the provided payload is corrupted).

## Request contract — every definition part carries all three members

Microsoft refuses a `definition.parts` element that lacks `payloadType`: `400`, `InvalidInput` /
`InvalidParameter` — "Required property 'payloadType' not found in JSON.", naming the path of the
incomplete part. The same request with `payloadType` on that part returns `200`. Microsoft's spec declares
`path`, `payload` and `payloadType` all optional on the part object.

`path`, `payload` and `payloadType` are therefore required on every `body:definition.parts` item,
so the omission is refused locally with the missing member named, before a Microsoft round trip.
Microsoft's own definition-part examples on
https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/update-data-pipeline-definition
(retrieved 2026-08-26) supply all three on every part.

The array and the `definition` wrapper are as captured, and `definition` is required on this
operation. The requirement is declared on the part object itself, as for every item type
([contract format](../../docs/formats/operation-contract.md#request-member)).

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates that named a connection, a copy job or a semantic model that does not exist were refused with 400, and reading back returned the new content. Refusals for a missing member, an invalid value or a child pipeline that could not be found left the earlier content in place. A refused create left no item.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
