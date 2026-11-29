---
plane: Fabric
spotultra_id: "625"
operation_id: Mirroring_StartMirroring
capability: sql/sql-database-mirroring/start
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 625 — Mirroring_StartMirroring

## 1. Resuming mirroring after a schema change

A database administrator stopped mirroring on a table so they could add a clustered columnstore index, which can't be created while mirroring is running. Once the index is created, starting mirroring again resumes replication of that database's changes to OneLake.

## 2. Restarting mirroring after planned maintenance

A team paused mirroring on a database during a maintenance window to make changes safely. After the maintenance finishes, starting mirroring brings the database's OneLake replication back online.

## 3. Automating a pause-and-resume workflow

A pipeline needs to temporarily pause mirroring on a database to run a batch schema operation, then resume mirroring automatically afterward. Calling start mirroring as the final step of that pipeline turns replication back on without manual intervention.
