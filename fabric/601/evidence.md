---
plane: Fabric
spotultra_id: "601"
operation_id: CustomPools_UpdateWorkspaceCustomPool
capability: spark/custom-pools/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

## Spec source

`tools/sources/authoring/spark/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "601"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/custom-pools.json` (spec record)

"Update custom pool." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["patch"].summary`)
Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["patch"].description`)
Required Delegated Scopes: `Workspace.ReadWrite.All`. (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["patch"].description`)
Other status codes: `UnknownError` — "An error occurred." (`paths["/v1/workspaces/{workspaceId}/spark/pools/{poolId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/update-workspace-custom-pool

Service: Spark. API Version: v1.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/pools/{poolId}`.
URI parameters: `poolId` (path, required, uuid); `workspaceId` (path, required, uuid).
Request body `UpdateCustomPoolRequest` (fields optional): `name` (1–64 characters, letters/numbers/dashes/underscores/spaces only, must be unique within the workspace; "Starter Pool" is a reserved name), `nodeFamily`, `nodeSize`, `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`), `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`).
Response 200 OK returns the updated `CustomPool` object (`id`, `name`, `type`, `nodeFamily`, `nodeSize`, `autoScale`, `dynamicExecutorAllocation`).
429 Too Many Requests returns a `Retry-After` header.
