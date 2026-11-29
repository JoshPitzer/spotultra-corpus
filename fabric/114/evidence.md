---
plane: Fabric
spotultra_id: "114"
operation_id: Workspaces_UpdateWorkspace
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 114 — Workspaces_UpdateWorkspace

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "114"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Updates the specified workspace properties. (`paths["/v1/workspaces/{workspaceId}"]["patch"].summary`)
Permissions: the caller must have *admin* workspace role. (`paths["/v1/workspaces/{workspaceId}"]["patch"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/update-workspace

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Request body: `displayName` (string) — the workspace display name; cannot exceed 256 characters; workspace names must be unique within the tenant; "Admin monitoring" is a reserved workspace name. `description` (string) — the workspace description; cannot exceed 4000 characters.
Response 200 OK returns a `Workspace` object, including `id`, `displayName`, `description`, `type`, `capacityId`, `domainId`, `tags`, and `capacityRegion`.
Response 429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating, in seconds, how long the client must wait before retrying.
Other status codes return a common `ErrorResponse`, including the `UnknownError` code for unspecified errors.
Sample request updates `displayName` and `description`; sample response echoes the updated workspace's `id`, `displayName`, `description`, `type`, `domainId`, and `capacityRegion`.
