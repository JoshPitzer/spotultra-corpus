---
plane: Fabric
spotultra_id: "653"
operation_id: Items_CreateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 653 — Items_CreateWarehouseSnapshot

## 1. Capturing a warehouse's state before a risky change

A team is about to run a large data migration against a warehouse and wants a safety net that reflects the warehouse exactly as it is right now. They create a warehouse snapshot with `parentWarehouseId` set to that warehouse and no `snapshotDateTime`, so it captures the current moment.

## 2. Producing a historical snapshot for a specific reporting period

A finance team needs a stable view of a warehouse as it stood at the close of the previous quarter, for repeatable reporting. They create a snapshot with `snapshotDateTime` set to that specific UTC date and time, giving them a fixed point-in-time capture to report against.

## 3. Automating scheduled snapshots of a production warehouse

A data platform team wants a nightly job that creates a fresh snapshot of a production warehouse for recovery and audit purposes. Their automation calls this operation each night with the warehouse's ID and a descriptive display name, and tracks the long-running operation to confirm each snapshot completes.
