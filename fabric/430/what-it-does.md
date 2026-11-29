---
plane: Fabric
spotultra_id: "430"
operation_id: ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

## Operation

DELETE `/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes an existing managed private endpoint from a Fabric workspace, identified by its endpoint ID. Once removed, the private network path it provided between the workspace and its target data source is torn down; the workspace no longer has that private connectivity option.

## What it returns or changes

On success the response is 200 OK with no response body. Tenant state changes: the specified managed private endpoint resource is removed from the workspace. Any connectivity the workspace had through that endpoint to its target private-link resource stops being available.

## Who can call it and at what scope

Effects are scoped to the specified workspace, not tenant-wide: only the managed private endpoint identified within that workspace is deleted. The caller must hold the *admin* role on that workspace and the delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the standard rate limit: exceeding the service rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying.
