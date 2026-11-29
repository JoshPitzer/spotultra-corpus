---
plane: Fabric
spotultra_id: "431"
operation_id: ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/get
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

## Operation

GET `/v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the current details of one specific managed private endpoint in a Fabric workspace, identified by its endpoint ID. It is a read: it reports the endpoint's identity, target, and current provisioning and connection status without changing anything.

## What it returns or changes

The response is a `ManagedPrivateEndpoint` object with the endpoint's `id`, `name`, `targetPrivateLinkResourceId` (the resource the endpoint connects to), `targetSubresourceType`, `provisioningState` (for example "Provisioning", "Succeeded", "Updating", "Deleting", or "Failed"), and `connectionState` (a status such as "Approved", "Pending", "Rejected", or "Disconnected", along with a description and any actions required). Nothing in the workspace or the endpoint is changed by this call. It is the read that follows a new endpoint created by Fabric 429 (`ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint`), with that answer's `id` as its `managedPrivateEndpointId`, until `provisioningState` is no longer `Provisioning` or `Updating`; `connectionState` is not part of that follow.

## Who can call it and at what scope

Results are scoped to the caller's access to the specified workspace, not tenant-wide: the call returns details for one endpoint in the workspace identified by `workspaceId`. The caller must hold the *viewer* role or higher on that workspace and the delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the standard rate limit: exceeding the service rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying.
