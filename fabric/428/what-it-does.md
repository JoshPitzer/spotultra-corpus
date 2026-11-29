---
plane: Fabric
spotultra_id: "428"
operation_id: ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints
capability: fabric-networking/managed-private-endpoints/list
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

## Operation

GET `/v1/workspaces/{workspaceId}/managedPrivateEndpoints` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full list of managed private endpoints associated with a Fabric workspace, identified by its workspace ID. Managed private endpoints let a workspace reach data sources over a private network connection rather than the public internet. This operation only reads that list — it does not create, modify, or delete any managed private endpoint.

Results can be paginated: the caller can pass a `continuationToken` query parameter to retrieve a subsequent page, and a response that has more results includes a `continuationToken` and `continuationUri` for fetching the next batch.

## What it returns or changes

The response is a list of managed private endpoint objects for the workspace. Each entry includes the endpoint's ID, its name, the resource ID of the target data source (`targetPrivateLinkResourceId`), the target sub-resource type, its provisioning state (for example Provisioning, Succeeded, Updating, Deleting, or Failed), and its connection state (status such as Pending, Approved, Rejected, or Disconnected, plus a description and any actions required). Nothing about the workspace or its endpoints is changed by this call.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path, not tenant-wide. The caller must have the *viewer* workspace role or higher on that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

If the service rate limit is exceeded, the call returns 429 Too Many Requests with a `Retry-After` header indicating how long to wait before retrying. Results are paginated via `continuationToken`.
