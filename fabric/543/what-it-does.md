---
plane: Fabric
spotultra_id: "543"
operation_id: Items_DeleteOrgAppAudience
capability: apps/org-app-audiences/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 543 — Items_DeleteOrgAppAudience

## Operation

DELETE `/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes one specific OrgAppAudience from a workspace, identified by its `orgAppAudienceId`. It targets exactly the item named in the request path — there is no bulk or conditional delete, and no confirmation step beyond issuing the call.

## What it returns or changes

On success the OrgAppAudience is removed from the workspace and the response is `200 OK` with no body. If the item cannot be found, the call fails with an `ItemNotFound` error rather than succeeding silently.

## Who can call it and at what scope

The effect is scoped to the single OrgAppAudience named in the request, within its workspace, not tenant-wide: the caller must hold write permissions on that specific item. The required delegated scope is `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header indicating how long to wait before retrying. Deletion is permanent — the documentation and spec describe no soft-delete, recycle bin, or undo mechanism for this operation.
