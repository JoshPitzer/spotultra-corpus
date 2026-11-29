---
plane: Fabric
spotultra_id: "550"
operation_id: Items_DeleteOrgApp
capability: apps/org-apps/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 550 — Items_DeleteOrgApp

## Operation

DELETE `/v1/workspaces/{workspaceId}/orgApps/{orgAppId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one OrgApp item, identified by its ID, from the specified workspace. It targets exactly one already-existing OrgApp — the caller must know both the workspace ID and the OrgApp's own ID before calling it.

## What it returns or changes

This is a write: it removes the OrgApp item from the workspace's content. A successful call returns 200 OK with no response body. There is no soft-delete or recovery behavior described in the spec or documentation — the OrgApp and its content are simply gone.

## Who can call it and at what scope

The effect is scoped to the single OrgApp named by `orgAppId` inside the workspace named by `workspaceId` — it does not touch any other item. The caller must have *write* permissions for that specific OrgApp, and the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. If the specified OrgApp doesn't exist (or the caller lacks access to it), the call fails with an ItemNotFound error. No other rate limit or preview/beta restriction is stated in the spec or documentation.
