---
plane: Fabric
spotultra_id: "635"
operation_id: Workspaces_UnassignFromCapacity
capability: workspaces-folders/capacity-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromCapacity
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 635 — Workspaces_UnassignFromCapacity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "635"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Unassigns the specified workspace from capacity. (`paths["/v1/workspaces/{workspaceId}/unassignFromCapacity"]["post"].summary`)
Permissions: the caller must have admin role on the workspace. (`paths["/v1/workspaces/{workspaceId}/unassignFromCapacity"]["post"].description`)
Required Delegated Scopes: Capacity.ReadWrite.All and Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/unassignFromCapacity"]["post"].description`)
Limitations: workspaces with Fabric items (non-PowerBI) cannot be unassigned from capacity of supported type. (`paths["/v1/workspaces/{workspaceId}/unassignFromCapacity"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/unassign-from-capacity

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/unassignFromCapacity`.
URI parameter: `workspaceId` (path, required, uuid) — the workspace ID. No request body.
Response: 202 Accepted, meaning the unassignment has been accepted and is still running. A 429 Too Many Requests response comes with a `Retry-After` header. Any other status code carries a common `ErrorResponse`, `UnknownError` being one example.
Sample request: `POST /v1/workspaces/{workspaceId}/unassignFromCapacity` with no body; sample response status 202.

## Notes

The 202 Accepted response means the write is asynchronous: the unassignment is "in progress" after the call returns, not completed synchronously.
