---
plane: Fabric
spotultra_id: "634"
operation_id: Workspaces_UnapplyWorkspaceTags
capability: tags/workspace-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 634 — Workspaces_UnapplyWorkspaceTags

## Operation

POST `/v1/workspaces/{workspaceId}/unapplyTags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one or more tags that are currently applied to an entire workspace, rather than to a single item within it. The caller identifies the workspace by its ID and supplies an array of tag IDs in the request body; the service detaches each of those tags from the workspace as a whole.

This removes the association between the workspace and the tag; it does not delete the tag itself, which remains available for use elsewhere. This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

## What it returns or changes

On success the response is 200 OK with no body — the specified tags are no longer associated with the workspace. The request body accepts a single field, `tags`, an array of tag ID uuids; every tag ID in that array is removed from the target workspace.

## Who can call it and at what scope

The effect is scoped to the entire workspace named by `workspaceId`. Unlike the sibling operation that applies workspace tags, this operation's documented permission requirement is that the caller must be a Fabric administrator or authenticate using a service principal, rather than merely holding admin permissions on the workspace itself. The required delegated scope is the tenant-wide `Tenant.ReadWrite.All`, rather than the workspace-scoped `Workspace.ReadWrite.All` used to apply workspace tags. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release and is not recommended for production use. No numeric rate limit is stated for this operation. A 429 response includes a `Retry-After` header. Documented error conditions include `WorkspaceNotFound` (the workspace cannot be found), `EntityNotFound` (a supplied tag ID does not exist), and `InvalidInputs` (invalid input was provided).
