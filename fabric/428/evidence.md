---
plane: Fabric
spotultra_id: "428"
operation_id: ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints
capability: fabric-networking/managed-private-endpoints/list
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

## Spec source

`tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` — the operation located by `"x-spotultra-spotultra-id": "428"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` (spec record)

Returns a list of managed private endpoints associated with the specified workspace. (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["get"].summary`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/managed-private-endpoints/list-workspace-managed-private-endpoints

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
The request accepts an optional `continuationToken` query parameter for retrieving the next page of results, and a successful response may include a `continuationToken` and `continuationUri` for further pages.
A successful 200 OK response returns a `ManagedPrivateEndpoints` object whose `value` array lists each endpoint's id, name, targetPrivateLinkResourceId, targetSubresourceType, provisioningState, and connectionState.
A 429 Too Many Requests response indicates the service rate limit was exceeded, with a `Retry-After` header indicating how long to wait before retrying.
