---
plane: Fabric
spotultra_id: "199"
operation_id: Items_ListDataPipelines
capability: data-factory/data-pipeline/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 199 — Items_ListDataPipelines

## Spec source

`tools/sources/authoring/data-factory/actions/data-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "199"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-pipeline.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataPipelines"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/items/list-data-pipelines

Returns a list of data pipelines from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Optional query parameters: `recursive` (lists items in a folder and its nested folders, or just a folder only; default value is true), `rootFolderId` (filters items based on a specific root folder; if not provided, the workspace is used as the root folder), `continuationToken` (a token for retrieving the next page of results).
Response 200 returns a `DataPipelines` object with fields `value` (array of `DataPipeline`), `continuationToken`, and `continuationUri` (the latter two removed from the response when there are no more records).
Each `DataPipeline` in the list includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, and `defaultIdentity`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error code `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
