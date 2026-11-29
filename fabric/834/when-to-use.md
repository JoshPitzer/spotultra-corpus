---
plane: Fabric
spotultra_id: "834"
operation_id: OneLakeSettings_ModifyAccessTimeTracking
capability: onelake/settings/modify-access-time-tracking
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 834 — OneLakeSettings_ModifyAccessTimeTracking

## Use this when

- I want OneLake to record when files in a workspace were last read or written.
- I want to find files nobody has used recently so I can move them to a cheaper tier or clean them up.
- I want to stop last-access tracking for a workspace.
- I am setting up storage lifecycle management for a workspace and need access times recorded.
