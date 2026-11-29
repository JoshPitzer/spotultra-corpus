---
plane: Fabric
spotultra_id: "602"
operation_id: WorkspaceSettings_GetSparkSettings
capability: spark/spark-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 602 — WorkspaceSettings_GetSparkSettings

## Use this when

- You need to check which compute pool a workspace is currently using by default for Spark workloads.
- You want to confirm whether high-concurrency session sharing is enabled for notebooks in a workspace.
- You're auditing a workspace's Spark session timeout setting before troubleshooting sessions that end unexpectedly.
- You need to know the workspace's default Spark environment and runtime version before running a notebook or job.
- You want to verify whether automatic logging of machine learning experiments is turned on for a workspace.
- You're comparing Spark settings across several workspaces to check for consistency.
