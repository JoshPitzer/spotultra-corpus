---
plane: Fabric
spotultra_id: "204"
operation_id: Items_GetDataPipelineDefinition
capability: data-factory/data-pipeline/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 204 — Items_GetDataPipelineDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "204"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

When you get a DataPipeline's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition"]["post"].description`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/get-data-pipeline-definition

Returns the specified data pipeline public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameters: `workspaceId`, `dataPipelineId` (both required). Optional query parameter: `format` — the format of the data pipeline public definition.
Responses: 200 OK returns a `DataPipelineDefinitionResponse` containing a `definition` object made of `parts` (each with `path`, `payload`, and `payloadType` such as `InlineBase64`); 202 Accepted means retrieving the definition is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error code `OperationNotSupportedForItem` — operation not supported for requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
