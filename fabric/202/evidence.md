---
plane: Fabric
spotultra_id: "202"
operation_id: Items_GetDataPipeline
capability: data-factory/data-pipeline/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 202 — Items_GetDataPipeline

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "202"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Returns properties of the specified data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["get"].description`)
Required Delegated Scopes: DataPipeline.Read.All or DataPipeline.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/get-data-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameters: `workspaceId`, `dataPipelineId` (both required).
Response 200 returns a `DataPipeline` object with fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, `defaultIdentity`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes: common error code `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
