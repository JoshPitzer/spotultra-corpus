---
plane: Fabric
spotultra_id: "914"
operation_id: ComputeSettings_ResizeCompute
capability: sql/sql-database/resize-compute
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute/resize
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 914 — ComputeSettings_ResizeCompute

## 1. Scaling up for month-end

A DBA reads the allowed targets with fabric/882, resizes to a higher value with fabric/914, and polls fabric/91 until the operation succeeds.

## 2. Limiting a development database

To keep a development database from using too much of the shared capacity, an admin resizes it to the lowest value in `supportedMaxVCores` with fabric/914.

## 3. Target too small

A resize down fails with `StorageExceedsTargetMaxVCores`. The DBA picks a larger target from fabric/882 instead.
