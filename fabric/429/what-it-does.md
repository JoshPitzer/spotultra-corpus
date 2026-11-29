---
plane: Fabric
spotultra_id: "429"
operation_id: ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/create
method: POST
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

## Operation

POST `/v1/workspaces/{workspaceId}/managedPrivateEndpoints` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new managed private endpoint in a Fabric workspace. A managed private endpoint lets Fabric reach a data source over a private network path instead of the public internet, so it is how a workspace establishes secure, private connectivity to a resource such as a SQL server.

The caller supplies a name for the endpoint and the resource ID of the target data source (`targetPrivateLinkResourceId`), plus optional fields: a sub-resource type identifying which private-link resource on the target to connect to, an approval request message, and a list of fully qualified domain names to associate with the endpoint. Fabric provisions the endpoint and returns its identity along with a provisioning state.

## What it returns or changes

On success (201 Created), the response body is a `ManagedPrivateEndpoint` object containing the new endpoint's `id`, `name`, `targetPrivateLinkResourceId`, `provisioningState` (for example "Provisioning" immediately after creation, progressing to "Succeeded" or "Failed"), and `targetSubresourceType`. A `Location` response header gives the URL of the created endpoint. Tenant state changes: a new managed private endpoint resource now exists in the workspace and, once approved and provisioned, enables private connectivity from that workspace to the named target. The 201 means the endpoint exists, not that it is ready: while `provisioningState` is `Provisioning` or `Updating` it is followed by Fabric 431 (`ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint`) with the new `id`, until that reports `Succeeded` or `Failed`. Approval of the connection by the target resource's owner (`connectionState.status`) is a separate matter that this follow does not wait for.

Notable optional request fields: `targetSubresourceType` selects which sub-resource of the target to connect to; `requestMessage` is passed along to help the target resource's owner approve the private endpoint request; `targetFQDNs` lets the caller associate specific fully qualified domain names with the endpoint (up to 20).

## Who can call it and at what scope

Effects are scoped to the specified workspace, not tenant-wide: the endpoint is created inside the workspace identified by `workspaceId`. The caller must hold the *admin* role on that workspace and the delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The workspace must be on a supported Fabric capacity to create a managed private endpoint. The endpoint name must not exceed 64 characters, `requestMessage` must not exceed 140 characters, and `targetFQDNs` must not contain more than 20 entries. Exceeding the service rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying.
