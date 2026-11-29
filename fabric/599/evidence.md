---
plane: Fabric
spotultra_id: "599"
operation_id: CustomPools_DeleteWorkspaceCustomPool
capability: spark/custom-pools/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

## Spec source

`tools/sources/authoring/spark/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "599"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/custom-pools.json` (spec record)

"Delete custom pool." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["delete"].summary`)
Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["delete"].description`)
Required Delegated Scopes: `Workspace.ReadWrite.All`. (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["delete"].description`)
URI parameters: `poolId` (path, required, uuid) — "The custom pool ID." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["delete"].parameters[1].description`); `workspaceId` (path, required, uuid).
Other status codes: `UnknownError` — "An error occurred." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/delete-workspace-custom-pool

Service: Spark. API Version: v1.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/pools/{poolId}`.
Response 200 OK with no response body on success.
429 Too Many Requests returns a `Retry-After` header.
No statement is made on this page (or in the spec) about what happens to Spark sessions or jobs currently running on the pool at the time of deletion, or about deleting the reserved "Starter Pool."
