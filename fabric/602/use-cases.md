---
plane: Fabric
spotultra_id: "602"
operation_id: WorkspaceSettings_GetSparkSettings
capability: spark/spark-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 602 — WorkspaceSettings_GetSparkSettings

## 1. Troubleshooting why Spark sessions end sooner than expected

A user notices their interactive Spark sessions in a workspace terminate faster than they'd like and wants to check the current session timeout setting before asking an admin to change it. This operation returns `job.sessionTimeoutInMinutes` along with the rest of the workspace's Spark configuration.

## 2. Confirming the default compute pool before running a notebook

Before running a new notebook in a workspace, a data scientist wants to know which compute pool will be used by default and whether custom compute is allowed. This operation returns the `pool` settings, including the default pool and whether customization is enabled.

## 3. Auditing Spark configuration consistency across workspaces

A platform team wants to confirm that several workspaces share the same Spark environment version and high-concurrency settings as part of a governance review. Calling this operation for each workspace returns the settings needed to compare them.
