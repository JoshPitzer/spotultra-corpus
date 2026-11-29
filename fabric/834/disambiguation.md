---
plane: Fabric
spotultra_id: "834"
operation_id: OneLakeSettings_ModifyAccessTimeTracking
capability: onelake/settings/modify-access-time-tracking
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 834 — OneLakeSettings_ModifyAccessTimeTracking

## Commonly confused with

### Fabric 523 — OneLakeSettings_GetSettings

fabric/523 reads the workspace's OneLake settings, including the access time tracking status; this operation changes that status.

Choose Fabric 523 when: you only want to see the current OneLake settings.

### Fabric 524 — OneLakeSettings_ModifyDefaultTier

fabric/524 sets the workspace's default OneLake storage tier, not whether access times are recorded.

Choose Fabric 524 when: you want to change the default access tier for OneLake data.

### Fabric 835 — OneLakeSettings_ModifyFileSoftDelete

fabric/835 changes file soft-delete retention for the workspace, a different OneLake setting.

Choose Fabric 835 when: you want deleted files kept for a period before permanent deletion.

### Fabric 525 — OneLakeSettings_ModifyDiagnostics

fabric/525 turns OneLake diagnostic logging on or off and sets where logs go; it does not touch file access timestamps.

Choose Fabric 525 when: you want OneLake diagnostic logs for the workspace.
