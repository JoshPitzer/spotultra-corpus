---
plane: Fabric
spotultra_id: "551"
operation_id: Items_GetOrgApp
capability: apps/org-apps/get
method: GET
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 551 — Items_GetOrgApp

## Operation

GET `/v1/workspaces/{workspaceId}/orgApps/{orgAppId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific OrgApp, identified by its ID, in the specified workspace. Unlike listing OrgApps, it targets a single, already-known item and returns its current details in one call.

## What it returns or changes

The response is the `OrgApp` object for the requested item: its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any `defaultIdentity`, applied `sensitivityLabel` and `tags`, and OrgApp-specific `properties` — notably `oneLakeRootPath`, the OneLake path to the OrgApp's root directory. This is a read-only call; it changes nothing about tenant state. The only inputs are the workspace ID and the OrgApp ID that together identify which item to return.

## Who can call it and at what scope

Results are scoped to the single OrgApp named by `orgAppId` inside the workspace named by `workspaceId` — the caller gets details for that one item only, not the whole workspace. The caller must have *read* permissions for that specific OrgApp, and the delegated scope Item.Read.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. If the specified OrgApp doesn't exist (or the caller lacks access to it), the call fails with an ItemNotFound error. No other rate limit or preview/beta restriction is stated in the spec or documentation.
