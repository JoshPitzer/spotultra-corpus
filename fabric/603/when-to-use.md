---
plane: Fabric
spotultra_id: "603"
operation_id: WorkspaceSettings_UpdateSparkSettings
capability: spark/spark-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 603 — WorkspaceSettings_UpdateSparkSettings

## Use this when

- You need to change the default compute pool that Spark items in a workspace use, either to a different custom pool or a resized starter pool.
- You want to turn high-concurrency session sharing on or off for interactive or pipeline notebook runs in a workspace.
- You need to extend or shorten how long inactive Spark sessions run before they're terminated.
- You want to set or change the workspace's default Spark environment and runtime version.
- You're enabling or disabling conservative job admission to change how the workspace reserves cores for active Spark jobs.
- You want to turn automatic logging of machine learning experiments on or off workspace-wide.
- You're standardizing Spark settings across several workspaces to match an organization's policy.
