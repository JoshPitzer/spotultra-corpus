---
plane: Fabric
spotultra_id: "597"
operation_id: CustomPools_ListWorkspaceCustomPools
capability: spark/custom-pools/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 597 — CustomPools_ListWorkspaceCustomPools

## Spec source

`tools/sources/authoring/spark/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "597"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/custom-pools.json` (spec record)

"List custom pools." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["get"].summary`)
Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `continuationToken` (query, optional, string) — "Continuation token. Used to get the next items in the list." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["get"].parameters[1].description`)
Other status codes: `UnknownError` — "An error occurred." (`paths["/v1/workspaces/{workspaceId}/spark/pools"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/list-workspace-custom-pools

Service: Spark. API Version: v1.
Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/pools`, with optional `?continuationToken={continuationToken}`.
Response 200 OK returns a `CustomPools` object: required `value` (array of `CustomPool`, each with optional `id` (uuid), `name`, `type` (`Workspace` or `Capacity`), `nodeFamily` (`MemoryOptimized`), `nodeSize` (`Small`/`Medium`/`Large`/`XLarge`/`XXLarge`), `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`) and `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`)), plus optional `continuationToken` and `continuationUri` when more results remain. The sample response lists the workspace's built-in starter pool alongside custom pools created in the workspace.
429 Too Many Requests returns a `Retry-After` header.
