---
plane: Fabric
spotultra_id: "114"
operation_id: Workspaces_UpdateWorkspace
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 114 — Workspaces_UpdateWorkspace

## Operation

PATCH `/v1/workspaces/{workspaceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of an existing Fabric workspace, identified by its workspace ID. It changes the workspace's display name, its description, or both, by sending only the fields that need to change in the request body.

The display name is the name shown for the workspace throughout Fabric; it cannot exceed 256 characters and must be unique within the tenant. Fabric also reserves "Admin monitoring" as a workspace name, so that value cannot be assigned through this operation. The description is free text about the workspace's purpose and cannot exceed 4000 characters.

This is a targeted property update: it changes only the display name and/or description of a workspace that already exists. It does not create a workspace, delete one, change its capacity assignment, move it between domains, or alter its role assignments.

## What it returns or changes

On success, the workspace's `displayName` and/or `description` are updated in the tenant, and the response returns the full updated `Workspace` object: its `id`, `displayName`, `description`, `type` (for example, a standard Workspace, a Personal workspace, or an AdminWorkspace), `capacityId`, `domainId`, any applied `tags`, and its `capacityRegion`. Fields omitted from the request body are left unchanged.

## Who can call it and at what scope

The caller must hold the *admin* role on the specific workspace being updated — this is a caller-scoped operation, not a tenant-wide administrative action; it acts only on the one workspace named in the path and requires the caller to already be an admin of that workspace. The required delegated scope is Workspace.ReadWrite.All. Supported identities are users, service principals, and managed identities.

## Limitations

If the service rate limit is exceeded, the API returns 429 Too Many Requests with a `Retry-After` header stating how many seconds to wait before retrying. Beyond documented rate limiting, no pagination, preview/beta flag, or plan restriction is stated for this operation.
