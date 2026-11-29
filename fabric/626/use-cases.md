---
plane: Fabric
spotultra_id: "626"
operation_id: Mirroring_StopMirroring
capability: sql/sql-database-mirroring/stop
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 626 — Mirroring_StopMirroring

## 1. Creating a clustered columnstore index

A database administrator needs to add a clustered columnstore index to a table in a mirrored database, but that can't be done while mirroring is running. Stopping mirroring on the database first clears the way to make that schema change.

## 2. Pausing replication for planned maintenance

A team needs to perform maintenance on a database and wants to avoid replicating intermediate, inconsistent states to OneLake during that window. Stopping mirroring halts replication until the maintenance is complete.

## 3. Pausing mirroring as part of an automated batch job

A pipeline needs to run a batch schema operation on a mirrored database that requires mirroring to be off. Calling stop mirroring at the start of that pipeline pauses replication before the operation runs, to be resumed once it finishes.
