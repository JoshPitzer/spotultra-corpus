---
plane: Fabric
spotultra_id: "431"
operation_id: ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/get
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

## Spec source

`tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` — the operation located by `"x-spotultra-spotultra-id": "431"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` (spec record)

"Gets the specified managed private endpoint." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["get"].summary`)
"Permissions: The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["get"].description`)
"Microsoft Entra supported identities" (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["get"].description`) table lists User: Yes, and Service principal and Managed identities: Yes.
URI parameters: `workspaceId` (path, required, uuid) and `managedPrivateEndpointId` (path, required, uuid, "The managed private endpoint ID." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}"]["get"].parameters[1].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/managed-private-endpoints/get-workspace-managed-private-endpoint

Responses: `200 OK` returns a `ManagedPrivateEndpoint` once the request completes; `429 Too Many Requests` means the rate limit was exceeded, and its `Retry-After` header gives the number of seconds the client has to wait before it sends more requests.
The 200 response body is a `ManagedPrivateEndpoint` object with optional string members `id` (uuid), `name`, `targetPrivateLinkResourceId`, `provisioningState` and `targetSubresourceType`, and an optional `connectionState` object whose optional string members are `status`, `description` and `actionsRequired`; together they show the endpoint's id, name, target resource, provisioning state, connection state (status, description and actions required), and sub-resource type.
