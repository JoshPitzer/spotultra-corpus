---
plane: Fabric
spotultra_id: "526"
operation_id: OneLakeSettings_ModifyImmutabilityPolicy
capability: onelake/settings/modify-immutability-policy
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

## Use this when

- You need to lock a workspace's diagnostic logs so they cannot be altered for a set number of days, for compliance or audit purposes.
- You already have a retention period applied to a workspace's diagnostic logs and need to extend it to a longer duration.
- You are setting up a retention-lock requirement on diagnostic logs for a workspace that is already collecting logs from other workspaces.
- You want written confirmation that a diagnostic-log immutability policy has been created or updated, or a clear error if the requested retention period would reduce the existing one.
