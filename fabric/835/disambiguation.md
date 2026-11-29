---
plane: Fabric
spotultra_id: "835"
operation_id: OneLakeSettings_ModifyFileSoftDelete
capability: onelake/settings/modify-file-soft-delete
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 835 — OneLakeSettings_ModifyFileSoftDelete

## Commonly confused with

### Fabric 523 — OneLakeSettings_GetSettings

fabric/523 reads the workspace's OneLake settings, including the current soft-delete status and retention days; this operation changes them.

Choose Fabric 523 when: you only need to see the current soft-delete policy.

### Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

fabric/526 sets an immutability policy (how long a scope such as diagnostic logs cannot be changed or deleted), which is different from keeping deleted files recoverable.

Choose Fabric 526 when: you need data to be undeletable for a period rather than recoverable after deletion.

### Fabric 834 — OneLakeSettings_ModifyAccessTimeTracking

fabric/834 turns OneLake access time tracking on or off, a different OneLake setting.

Choose Fabric 834 when: you want file reads and writes to update their last access time.

### Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

fabric/521 imports a OneLake lifecycle policy for the workspace rather than setting soft-delete retention.

Choose Fabric 521 when: you want to apply a lifecycle management policy.
