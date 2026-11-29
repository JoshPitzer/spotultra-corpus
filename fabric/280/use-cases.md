---
plane: Fabric
spotultra_id: "280"
operation_id: Items_DeleteEventhouse
capability: eventhouse/eventhouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 280 — Items_DeleteEventhouse

## 1. Cleaning up a leftover test eventhouse

An engineer created an eventhouse to try out a real-time monitoring proof of concept, and now that the trial is over, the item is just taking up space in the workspace. Deleting it removes the item so the workspace stays tidy.

## 2. Decommissioning a retired real-time solution

A team is shutting down a legacy telemetry pipeline and the eventhouse it fed into is no longer needed. Deleting the eventhouse removes it along with the query and ingestion endpoints it exposed, completing the decommission.

## 3. Permanently removing an eventhouse with no recovery needed

An administrator wants to make sure a decommissioned eventhouse can never be restored, for example to satisfy a data retention policy. Requesting a hard delete removes the item permanently, bypassing any soft-deletion recovery window.
