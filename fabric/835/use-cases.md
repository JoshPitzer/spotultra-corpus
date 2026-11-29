---
plane: Fabric
spotultra_id: "835"
operation_id: OneLakeSettings_ModifyFileSoftDelete
capability: onelake/settings/modify-file-soft-delete
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 835 — OneLakeSettings_ModifyFileSoftDelete

## 1. Protecting against accidental deletion

After a user deleted the wrong folder, a workspace admin calls this operation with `status` `Enabled` and `retentionPeriodInDays` 30, then reads back the result with fabric/523. Files deleted from now on are kept for 30 days.

## 2. Shortening retention

To reduce storage held by deleted files, an admin calls this operation again with `Enabled` and 7 days. Files deleted after the change are kept 7 days, while files already soft-deleted keep the expiry they had.

## 3. Applying one policy to many workspaces

A governance script lists workspaces with fabric/106 and calls this operation on each one with the organisation's retention period. If a call fails, the script retries with the same settings, since a failure does not prove the policy was left unchanged.
