---
plane: Fabric
spotultra_id: "552"
operation_id: Items_UpdateOrgApp
capability: apps/org-apps/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 552 — Items_UpdateOrgApp

## Operation

PATCH `/v1/workspaces/{workspaceId}/orgApps/{orgAppId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the display name and/or description of one already-existing OrgApp, identified by its ID, in the specified workspace. It changes the item's metadata only — the display name shown for the item and its description text — not its packaged definition content.

## What it returns or changes

This is a write: it changes the `displayName` and/or `description` recorded on the OrgApp item. The display name must follow the naming rules for the item type; the description has a maximum length of 256 characters. A successful call returns 200 OK with the updated `OrgApp` object reflecting the new values. Nothing about the OrgApp's underlying definition, its folder, or its sensitivity label is altered by this operation.

## Who can call it and at what scope

The effect is scoped to the single OrgApp named by `orgAppId` inside the workspace named by `workspaceId` — no other item is touched. The caller must have *read and write* permissions for that specific OrgApp, and the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. The call fails with ItemNotFound if the specified OrgApp doesn't exist, or with InvalidRequest if the update request itself is invalid (for example, an out-of-bounds description or a display name that violates naming rules). No other rate limit or preview/beta restriction is stated in the spec or documentation.
