---
plane: Fabric
spotultra_id: "152"
operation_id: Workspaces_ApplyWorkspaceTags
capability: tags/workspace-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 152 — Workspaces_ApplyWorkspaceTags

## Operation

POST `/v1/workspaces/{workspaceId}/applyTags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation applies one or more existing tenant or domain tags to an entire workspace, rather than to a single item within it. The caller identifies the workspace by its ID and supplies an array of tag IDs in the request body; the service attaches each of those tags to the workspace as a whole.

The tags applied must already exist as tenant or domain tags before they can be applied here; this operation does not create new tags. This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

## What it returns or changes

On success the response is 200 OK with no body — the specified tags are now associated with the workspace itself. The request body accepts a single field, `tags`, an array of tag ID uuids; every tag ID in that array is applied to the target workspace.

## Who can call it and at what scope

The effect is scoped to the entire workspace named by `workspaceId`, not to any single item inside it and not tenant-wide beyond that workspace. The caller must have admin permissions on that workspace — a workspace-level role requirement, not a tenant-administrator requirement. The required delegated scope is `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release and is not recommended for production use. No numeric rate limit is stated for this operation. A 429 response includes a `Retry-After` header. Documented error conditions include `WorkspaceNotFound` (the workspace cannot be found), `EntityNotFound` (a supplied tag ID does not exist), and `InvalidInputs` (invalid input was provided).
