---
plane: Fabric
spotultra_id: "882"
operation_id: ComputeSettings_GetComputeSettings
capability: sql/sql-database/get-compute-settings
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 882 — ComputeSettings_GetComputeSettings

## 1. Choosing a resize target

Before a heavy month-end load, a DBA reads the settings with fabric/882, picks the next value up from `supportedMaxVCores`, and resizes with fabric/914.

## 2. Confirming a resize

After fabric/914 completes (followed with fabric/91), the DBA reads fabric/882 again and checks that `maxVCores` shows the new ceiling.

## 3. Capacity review

A capacity admin lists the SQL databases in a workspace with fabric/615 and reads each one's `maxVCores` with fabric/882 to see which are set high.
