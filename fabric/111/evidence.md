---
plane: Fabric
spotultra_id: "111"
operation_id: Workspaces_DeleteWorkspace
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 111 — Workspaces_DeleteWorkspace

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "111"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Deletes the specified workspace and the items under it. (`paths["/v1/workspaces/{workspaceId}"]["delete"].summary`)
Permissions: the caller must have *admin* workspace role. (`paths["/v1/workspaces/{workspaceId}"]["delete"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/delete-workspace

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Responses: `200 OK` — request completed successfully.
`429 Too Many Requests` — the service rate limit was exceeded; the server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests.
Other status codes: `ErrorResponse`, with common error codes including `UnknownError`.
