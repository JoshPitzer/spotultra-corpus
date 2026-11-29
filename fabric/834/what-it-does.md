---
plane: Fabric
spotultra_id: "834"
operation_id: OneLakeSettings_ModifyAccessTimeTracking
capability: onelake/settings/modify-access-time-tracking
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 834 — OneLakeSettings_ModifyAccessTimeTracking

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Turns OneLake access time tracking on or off for a workspace. When it is on, reading or writing a OneLake file updates that file's Azure Storage `LastAccessTime`.

Metadata-only actions, such as reading properties, metadata or tags, do not update the timestamp. The change takes effect immediately.

## What it returns or changes

Changes the workspace's OneLake setting. The body has one required member, `status`, set to `Enabled` or `Disabled`. A 200 response has no body; the current value can be read back with fabric/523 under `lifecycle.accessTimeTracking`.

## Who can call it and at what scope

Scoped to the workspace in the path. The caller must have the *admin* workspace role. Delegated scope: OneLake.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

If the workspace has no items, OneLake storage is not provisioned and the call fails with `OneLakeNotProvisioned`. Other errors: `WorkspaceNotFound` and `UserNotAuthorized`. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute and this API 200 calls per minute; a 429 response carries `Retry-After`.
