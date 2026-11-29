---
plane: Fabric
spotultra_id: "835"
operation_id: OneLakeSettings_ModifyFileSoftDelete
capability: onelake/settings/modify-file-soft-delete
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 835 — OneLakeSettings_ModifyFileSoftDelete

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Sets the OneLake file soft-delete policy for a workspace: when enabled, deleted files are kept for a chosen number of days before they are removed for good; when disabled, files deleted afterwards are removed immediately.

Send `status` `Enabled` with `retentionPeriodInDays` (1 to 365), or `status` `Disabled`. Disabling discards the configured retention period, so it must be given again when re-enabling. Files that are already soft-deleted keep their existing expiry.

## What it returns or changes

Changes the workspace's OneLake policy and returns 200 with no body once the policy has been applied to the workspace's main storage account. Repeating the same settings asks for the same target configuration but is not treated as a no-op, and changing only the retention period while staying `Enabled` changes the policy. A failed response does not guarantee the policy is unchanged; retrying with the same complete settings is the documented recovery. The current value can be read with fabric/523 under `fileSoftDelete`.

## Who can call it and at what scope

Scoped to the workspace in the path. The caller must have the *admin* workspace role. Delegated scope: OneLake.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The setting does not affect retention for mirrored items. A new retention period applies only to data deleted after the change. It cannot target My Workspace (`LifecycleNotAllowedForMyWorkspace`), and fails with `InvalidRetentionPeriod` when the period is missing or outside 1 to 365 while enabled. A workspace without capacity returns `EntityNotFound` with `OneLakeNotProvisioned`; a missing workspace may surface as a permission failure (`InsufficientPrivileges`) rather than a not-found error. No throttling limit is stated.
