---
plane: Fabric
spotultra_id: "152"
operation_id: Workspaces_ApplyWorkspaceTags
capability: tags/workspace-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 152 — Workspaces_ApplyWorkspaceTags

## Spec source

`tools/sources/authoring/tags/actions/workspace-tags.json` — the operation located by `"x-spotultra-spotultra-id": "152"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/workspace-tags.json` (spec record)

Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/applyTags"]["post"].description`)
Permissions: the caller must have admin permissions on the workspace. (`paths["/v1/workspaces/{workspaceId}/applyTags"]["post"].description`)
Required Delegated Scopes: `Workspace.ReadWrite.All`. (`paths["/v1/workspaces/{workspaceId}/applyTags"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/apply-workspace-tags

Apply tags to a workspace. (Core service, API version v1.)
No "Limitations" section (no numeric rate limit) is stated on this page.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/applyTags`.
URI parameter: `workspaceId` (path, required, uuid).
Request body `ApplyWorkspaceTagsRequest`: `tags` — required array of tag ID uuids to apply.
Responses: 200 OK — Tags were applied successfully (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `WorkspaceNotFound` (server cannot find the requested workspace), `EntityNotFound` (tag ID does not exist), `InvalidInputs` (invalid input was provided).
Sample request applies an array of tag ID uuids to a specific workspace.
