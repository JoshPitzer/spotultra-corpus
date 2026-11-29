---
plane: Fabric
spotultra_id: "600"
operation_id: CustomPools_GetWorkspaceCustomPool
capability: spark/custom-pools/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 600 — CustomPools_GetWorkspaceCustomPool

## Spec source

`tools/sources/authoring/spark/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "600"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/custom-pools.json` (spec record)

"Get custom pool." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["get"].summary`)
Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["get"].description`)
URI parameters: `poolId` (path, required, uuid) — "The custom pool ID." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid).
Other status codes: `UnknownError` — "An error occurred." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/get-workspace-custom-pool

Service: Spark. API Version: v1.
Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/pools/{poolId}`.
Response 200 OK returns a single `CustomPool` object: `id`, `name`, `type` (`Workspace` or `Capacity`), `nodeFamily`, `nodeSize`, `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`), and `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`).
429 Too Many Requests returns a `Retry-After` header.
