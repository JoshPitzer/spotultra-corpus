---
plane: Fabric
spotultra_id: "626"
operation_id: Mirroring_StopMirroring
capability: sql/sql-database-mirroring/stop
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 626 — Mirroring_StopMirroring

## Use this when

- You need to create a clustered columnstore index on an existing table, which can't be done while the database's mirroring is running.
- A schema change needs to be made to a mirrored database that requires mirroring to be paused first.
- You need to temporarily halt a database's replication to OneLake during a maintenance window.
- You're troubleshooting a mirroring-related issue and need to pause replication while investigating.
- You're automating a workflow that pauses mirroring before a batch schema operation and plans to resume it afterward.
