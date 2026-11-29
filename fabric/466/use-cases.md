---
plane: Fabric
spotultra_id: "466"
operation_id: Mirroring_StopMirroring
capability: mirroring/mirrored-database/stop-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 466 — Mirroring_StopMirroring

## 1. Pausing mirroring during source database maintenance

A source database is about to undergo scheduled maintenance, and its Fabric mirroring should be paused first to avoid errors during the maintenance window. Stopping mirroring halts replication until it is manually started again.

## 2. Stopping a mirrored database before deleting it

Before permanently removing a mirrored database, an operator wants to stop its active replication cleanly first. Stopping mirroring transitions it out of `Running` state ahead of the deletion step.

## 3. Halting mirroring to investigate a replication problem

A mirrored database is producing unexpected data, and an engineer wants to stop active replication while diagnosing the cause. Stopping mirroring pauses further changes from being pulled in while the investigation proceeds.
