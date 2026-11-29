---
plane: Fabric
spotultra_id: "154"
operation_id: Workspaces_AssignToDomain
capability: workspaces-folders/domain-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToDomain
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 154 — Workspaces_AssignToDomain

## Spec source

`tools/sources/authoring/workspaces-folders/actions/domain-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "154"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/domain-assignment.json` (spec record)

Summary: "Assigns the specified workspace to the specified domain." (`paths["/v1/workspaces/{workspaceId}/assignToDomain"]["post"].summary`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/assignToDomain"]["post"].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/assignToDomain"]["post"].responses["200"].description`); 429 Too Many Requests with a `Retry-After` header when the service rate limit is exceeded; other status codes carry common error codes DomainNotFound, WorkspaceNotFound, InsufficientPermissionsToDomain, InsufficientWorkspaceRole, and UnknownError.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/assign-to-domain

Permissions: the caller must have contributor permissions or be a domain Admin, and the caller must have workspace admin role.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/assignToDomain`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Request body (`AssignWorkspaceToDomainRequest`): a required `domainId` (string uuid) identifying the domain that will receive the workspace.
Sample request shows a single-field body holding only the required `domainId` (string uuid), and the sample response is a bare 200 status code with no response body.

## Notes

This operation is a write: it changes the domain assignment of a workspace and returns no representation.
