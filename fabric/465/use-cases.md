---
plane: Fabric
spotultra_id: "465"
operation_id: Mirroring_StartMirroring
capability: mirroring/mirrored-database/start-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 465 — Mirroring_StartMirroring

## 1. Turning on mirroring right after a mirrored database finishes provisioning

A newly created mirrored database has finished setting up its SQL endpoint and reports an `Initialized` status. Starting mirroring on it begins the actual replication of source data into OneLake.

## 2. Resuming replication after it was intentionally stopped

Mirroring on a database was stopped earlier, perhaps for maintenance on the source system. Once the maintenance is complete, starting mirroring resumes replication from where it left off.

## 3. Restarting mirroring after fixing a configuration issue

A mirrored database's mirroring stopped due to an error, and the underlying issue (such as a source permissions problem) has now been resolved. Starting mirroring again attempts to bring the database back to a `Running` state.
