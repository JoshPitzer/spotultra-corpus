---
plane: Fabric
spotultra_id: "463"
operation_id: Mirroring_GetMirroringStatus
capability: mirroring/mirrored-database/get-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 463 — Mirroring_GetMirroringStatus

## 1. Confirming mirroring actually started after issuing a start command

After starting mirroring on a database, a caller wants to verify it's transitioned from `Starting` to `Running` rather than assuming success. Checking the mirroring status returns the current lifecycle state.

## 2. Checking whether a newly created mirrored database is ready

A mirrored database was just created and its SQL endpoint needs to finish provisioning before mirroring can begin. Checking the status shows whether it's still `Initializing` or has reached `Initialized` and is ready to start.

## 3. Investigating why a downstream report shows stale data

An analyst notices a report built on mirrored data looks stale and wants to know if mirroring has stopped or errored. Checking the mirroring status reveals whether it's `Stopped`, `Paused`, or carrying an `error`.
