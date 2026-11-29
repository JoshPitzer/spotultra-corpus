---
plane: Fabric
spotultra_id: "429"
operation_id: ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/create
method: POST
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

## Spec source

`tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` — the operation located by `"x-spotultra-spotultra-id": "429"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/managed-private-endpoints.json` (spec record)

"Creates a managed private endpoint in the specified workspace." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["post"].summary`)
"Permissions: The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["post"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["post"].description`)
"Limitations: To create managed private endpoint the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["post"].description`)
"Microsoft Entra supported identities" (`paths["/v1/workspaces/{workspaceId}/managedPrivateEndpoints"]["post"].description`) table lists User: Yes, and Service principal and Managed identities: Yes.
Request body `name`: "The private endpoint name. Should not be more than 64 characters." (`definitions["managedPrivateEndpoint.CreateManagedPrivateEndpointRequest"].properties.name.description`)
Request body `targetPrivateLinkResourceId`: "Resource Id of data source for which private endpoint needs to be created." (`definitions["managedPrivateEndpoint.CreateManagedPrivateEndpointRequest"].properties.targetPrivateLinkResourceId.description`)
Request body `requestMessage`: "Message to approve private endpoint request. Should not be more than 140 characters." (`definitions["managedPrivateEndpoint.CreateManagedPrivateEndpointRequest"].properties.requestMessage.description`)
Request body `targetFQDNs`: "Fully qualified domain names (FQDNs) to be associated with the private endpoint. Should not be more than 20 FQDNs." (`definitions["managedPrivateEndpoint.CreateManagedPrivateEndpointRequest"].properties.targetFQDNs.description`)
Request body `targetSubresourceType`: "Sub-resource pointing to [Private-link resoure](/azure/private-link/private-endpoint-overview#private-link-resource)." (`definitions["managedPrivateEndpoint.CreateManagedPrivateEndpointRequest"].properties.targetSubresourceType.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/managed-private-endpoints/create-workspace-managed-private-endpoint

Request body fields: `name` (required, string, at most 64 characters), `targetPrivateLinkResourceId` (required, string), `requestMessage` (optional, string, at most 140 characters), `targetFQDNs` (optional, string array, at most 20 FQDNs), `targetSubresourceType` (optional, string).
Responses: `201` returns a `ManagedPrivateEndpoint` once the request succeeds, along with a `Location` header holding the new endpoint's URL; `429` means the service's rate limit was hit, and its `Retry-After` header states how many seconds the client has to wait before it sends more requests.
The 201 response body is a `ManagedPrivateEndpoint` with optional members `id` (uuid string), `name`, `targetPrivateLinkResourceId`, `provisioningState` (known values `Deleting`, `Failed`, `Provisioning`, `Succeeded`, `Updating`; the set is open), `targetSubresourceType` and `connectionState` (`status`, `description`, `actionsRequired`).
