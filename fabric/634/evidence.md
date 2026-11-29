---
plane: Fabric
spotultra_id: "634"
operation_id: Workspaces_UnapplyWorkspaceTags
capability: tags/workspace-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 634 — Workspaces_UnapplyWorkspaceTags

## Spec source

`tools/sources/authoring/tags/actions/workspace-tags.json` — the operation located by `"x-spotultra-spotultra-id": "634"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/workspace-tags.json` (spec record)

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/unapplyTags"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/unapply-workspace-tags

Unapply tags from a workspace. (Core service, API version v1.)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (This is a stricter/different permission statement than its sibling apply-workspace-tags operation, which only requires admin permissions on the workspace.)
Required Delegated Scopes: `Tenant.ReadWrite.All` (a tenant-wide scope, versus the sibling apply operation's workspace-scoped `Workspace.ReadWrite.All`).
No "Limitations" section (no numeric rate limit) is stated on this page.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/unapplyTags`.
URI parameter: `workspaceId` (path, required, uuid).
Request body `UnapplyWorkspaceTagsRequest`: `tags` — required array of tag ID uuids to unapply.
Responses: 200 OK — Tags were unapplied successfully (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `WorkspaceNotFound` (server cannot find the requested workspace), `EntityNotFound` (tag ID does not exist), `InvalidInputs` (invalid input was provided).
Sample request removes an array of tag ID uuids from a specific workspace.
