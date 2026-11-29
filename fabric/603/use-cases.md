---
plane: Fabric
spotultra_id: "603"
operation_id: WorkspaceSettings_UpdateSparkSettings
capability: spark/spark-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 603 — WorkspaceSettings_UpdateSparkSettings

## 1. Switching a workspace's default compute pool

A workspace admin wants all Spark items in a workspace to run on a specific custom pool by default instead of the starter pool. This operation sets `pool.defaultPool` to the new pool's ID, applying the change workspace-wide.

## 2. Extending the Spark session timeout for long-running interactive work

Users in a workspace keep losing their interactive Spark sessions because the timeout is too short for their workflow. An admin updates `job.sessionTimeoutInMinutes` to a longer value so sessions stay active longer before being terminated.

## 3. Standardizing Spark environment versions across workspaces

A platform team wants every workspace in a business unit to default to the same Spark runtime version for consistency. Calling this operation for each workspace with the desired `environment.runtimeVersion` brings them into alignment.
