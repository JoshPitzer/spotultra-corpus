---
plane: Fabric
spotultra_id: "228"
operation_id: Workspaces_DeprovisionIdentity
capability: workspaces-folders/workspace-identity/deprovision
method: POST
path: /v1/workspaces/{workspaceId}/deprovisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 228 — Workspaces_DeprovisionIdentity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspace-identity.json` — the operation located by `"x-spotultra-spotultra-id": "228"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspace-identity.json` (spec record)

Summary: "Deprovision a workspace identity. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/deprovisionIdentity"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/deprovisionIdentity"]["post"].description`)
Permissions: the caller must have an *admin* role in the workspace. (`paths["/v1/workspaces/{workspaceId}/deprovisionIdentity"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/deprovisionIdentity"]["post"].description`)
Responses: 200 OK ("Successfully deprovisioned") with no response body; 202 Accepted ("Request accepted, identity deprovisioning in progress" (`paths["/v1/workspaces/{workspaceId}/deprovisionIdentity"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation; 429 Too Many Requests with a `Retry-After` header; other status codes carry the common error code UnknownError.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/deprovision-identity

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/deprovisionIdentity`.
URI parameter: `workspaceId` (path, required, string uuid) — the ID of the workspace. No request body is defined.
The `202` response carries a `Location` header pointing at the long-running operation (`/v1/operations/{operationId}`) and a `Retry-After` header giving the polling delay in seconds.

## Notes

This operation is a write: it removes the workspace's existing identity (application ID and service principal ID) as tenant-side state. As a long-running operation, a 202 response means the removal is still in progress and must be confirmed by polling the operation status.
