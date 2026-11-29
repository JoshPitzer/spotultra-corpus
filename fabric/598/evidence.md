---
plane: Fabric
spotultra_id: "598"
operation_id: CustomPools_CreateWorkspaceCustomPool
capability: spark/custom-pools/create
method: POST
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 598 — CustomPools_CreateWorkspaceCustomPool

## Spec source

`tools/sources/authoring/spark/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "598"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/custom-pools.json` (spec record)

"Create custom pool." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["post"].summary`)
Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["post"].description`)
Required Delegated Scopes: `Workspace.ReadWrite.All`. (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["post"].description`)
Other status codes: `UnknownError` — "An error occurred." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/create-workspace-custom-pool

Service: Spark. API Version: v1.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/pools`.
URI parameters: `workspaceId` (path, required, uuid).
Request body `CreateCustomPoolRequest` (all fields required): `name` (1–64 characters, letters/numbers/dashes/underscores/spaces only, must be unique within the workspace; "Starter Pool" is a reserved name), `nodeFamily` (e.g. `MemoryOptimized`), `nodeSize` (`Small`/`Medium`/`Large`/`XLarge`/`XXLarge`), `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`, each node count minimum 1), `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`, each minimum 1).
Response 201 Created returns the new `CustomPool` object (`id`, `name`, `type` set to `Workspace`, `nodeFamily`, `nodeSize`, `autoScale`, `dynamicExecutorAllocation`) plus a `Location` header containing the URL of the newly created pool.
429 Too Many Requests returns a `Retry-After` header.
