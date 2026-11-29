---
plane: Fabric
spotultra_id: "201"
operation_id: Items_DeleteDataPipeline
capability: data-factory/data-pipeline/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 201 — Items_DeleteDataPipeline

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "201"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Deletes the specified data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["delete"].description`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/delete-data-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameters: `workspaceId`, `dataPipelineId` (both required).
Optional query parameter: `hardDelete` — when set to `true`, the item is permanently deleted and cannot be recovered; when set to `false` or not specified, the item is soft-deleted if the item type supports it.
Responses: 200 OK on success, with no response body.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error code `ItemNotFound` — the requested item was not found.
Two documented examples: a plain `DELETE /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}` (soft delete) and a hard delete that sets the optional boolean `hardDelete` query parameter to true.
