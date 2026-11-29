---
plane: Fabric
spotultra_id: "636"
operation_id: Workspaces_UnassignFromDomain
capability: workspaces-folders/domain-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromDomain
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 636 — Workspaces_UnassignFromDomain

## Spec source

`tools/sources/authoring/workspaces-folders/actions/domain-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "636"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/domain-assignment.json` (spec record)

Summary: "Unassigns the specified workspace from domain." (`paths["/v1/workspaces/{workspaceId}/unassignFromDomain"]["post"].summary`)
Permissions: the caller must have workspace admin role. (`paths["/v1/workspaces/{workspaceId}/unassignFromDomain"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/unassignFromDomain"]["post"].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/unassignFromDomain"]["post"].responses["200"].description`); 429 Too Many Requests with a `Retry-After` header when the service rate limit is exceeded; other status codes carry common error codes WorkspaceNotFound, InsufficientWorkspaceRole, and UnknownError.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/unassign-from-domain

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/unassignFromDomain`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID. No request body is defined for this operation.
Sample request shows only the workspace ID in the path, with no request body, and the sample response is a bare 200 status code.

## Notes

This operation is a write: it removes the workspace's domain assignment and returns no representation.
