---
plane: Fabric
spotultra_id: "430"
operation_id: ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

## Spec source

`tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` — the operation located by `"x-spotultra-spotultra-id": "430"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` (spec record)

"Deletes the specified managed private endpoint." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["delete"].summary`)
"Permissions: The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["delete"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["delete"].description`)
"Microsoft Entra supported identities" (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["delete"].description`) table lists User: Yes, and Service principal and Managed identities: Yes.
URI parameters: `workspaceId` (path, required, uuid) and `managedPrivateEndpointId` (path, required, uuid, "The managed private endpoint ID." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["delete"].parameters[1].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/managed-private-endpoints/delete-workspace-managed-private-endpoint

Responses: `200 OK` on success, with no response body; `429 Too Many Requests` once the service rate limit has been exceeded, with a `Retry-After` header giving the number of seconds the client has to wait before its next request.
Sample request: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}` returning status code 200 with no body.
