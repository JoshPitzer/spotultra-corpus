---
plane: Fabric
spotultra_id: "192"
operation_id: Items_DeleteDataBuildToolJob
capability: data-factory/data-build-tool-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 192 — Items_DeleteDataBuildToolJob

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "192"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Deletes the specified DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].description`)
URI parameters: dataBuildToolJobId (path, required, uuid) — "The DataBuildToolJob ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].parameters[1].description`); workspaceId (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].parameters[0].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["delete"].responses["200"].description`) (no response body).

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/delete-data-build-tool-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}.
429 response returns a Retry-After header.
Other status codes: ItemNotFound - The requested item was not found.
