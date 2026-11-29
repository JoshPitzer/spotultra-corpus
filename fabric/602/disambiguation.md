---
plane: Fabric
spotultra_id: "602"
operation_id: WorkspaceSettings_GetSparkSettings
capability: spark/spark-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 602 — WorkspaceSettings_GetSparkSettings

## Commonly confused with

### Fabric 603 — WorkspaceSettings_UpdateSparkSettings

This sibling changes the workspace's Spark settings rather than only reading their current values.

Choose Fabric 603 when: one or more of the workspace's Spark settings (pool, environment, concurrency, logging, or job admission/timeout) need to be changed.
Choose this operation when: the goal is only to see the workspace's current Spark settings, not to change any of them.
