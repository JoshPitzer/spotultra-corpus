---
plane: Fabric
spotultra_id: "625"
operation_id: Mirroring_StartMirroring
capability: sql/sql-database-mirroring/start
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 625 — Mirroring_StartMirroring

## Use this when

- Mirroring to OneLake was stopped on a database and now needs to be turned back on.
- You've finished a schema change (such as adding a clustered columnstore index) that required mirroring to be paused, and mirroring should resume.
- A database's mirroring was disabled for maintenance and the maintenance window has ended.
- You need to confirm mirroring is active again after temporarily suspending it.
- You're automating a workflow that pauses mirroring for a batch operation and then restarts it afterward.
