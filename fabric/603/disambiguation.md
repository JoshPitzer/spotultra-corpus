---
plane: Fabric
spotultra_id: "603"
operation_id: WorkspaceSettings_UpdateSparkSettings
capability: spark/spark-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 603 — WorkspaceSettings_UpdateSparkSettings

## Commonly confused with

### Fabric 602 — WorkspaceSettings_GetSparkSettings

This sibling only reads the workspace's current Spark settings rather than changing them.

Choose Fabric 602 when: the goal is only to see the workspace's current Spark settings, such as before deciding whether a change is needed.
Choose this operation when: one or more of the workspace's Spark settings need to be changed.
