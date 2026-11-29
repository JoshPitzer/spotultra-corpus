---
plane: Fabric
spotultra_id: "107"
operation_id: Workspaces_CreateWorkspace
capability: workspaces-folders/workspaces/create
method: POST
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 107 — Workspaces_CreateWorkspace

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "107"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Creates a new workspace. (`paths["/v1/workspaces"]["post"].summary`)
Permissions: the caller must have permission to create workspaces granted by Fabric administrator. (`paths["/v1/workspaces"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/create-workspace

Permissions: the caller must have contributor permissions or be an Admin on the capacity.
Permissions: service principals must have permission granted by Fabric administrator to create workspaces, connections, and deployment pipelines.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces`.
Request body: `displayName` (required, string, up to 256 characters, must be unused, "Admin monitoring" is a reserved name); `capacityId` (optional, uuid, the capacity to assign the workspace to); `description` (optional, string, up to 4000 characters); `domainId` (optional, uuid, the domain to assign the workspace to).
Response: `201 Created` returns a `Workspace` object and a `Location` header with the URL of the newly created workspace.
Response: `429 Too Many Requests` when the service rate limit is exceeded, with a `Retry-After` header stating how long to wait.
Other status codes return common error codes including `DomainNotFound` and `InsufficientPermissionsToDomain`.
The `Workspace` object returned includes `id`, `displayName`, `description`, `type` (workspace type: Personal, Workspace, or AdminWorkspace), `capacityId`, `apiEndpoint`, `domainId`, `tags`, and `capacityRegion`.
