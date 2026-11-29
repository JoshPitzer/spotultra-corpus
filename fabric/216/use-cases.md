---
plane: Fabric
spotultra_id: "216"
operation_id: Items_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 216 — Items_DeleteDataflow

## 1. Removing a retired dataflow with recovery still possible

A team retires a data prep process but wants a safety net in case it was removed too soon, so the Dataflow item is deleted with the default soft-deletion behavior.

## 2. Permanently purging a dataflow that must not be recoverable

A dataflow contained sensitive test data and must be fully and irrecoverably removed, so it's deleted with `hardDelete` set to true.

## 3. Cleaning up duplicate Dataflow items after a migration

A migration accidentally created duplicate Dataflow items in a Fabric workspace, so the extras are deleted by workspace and dataflow ID to restore a clean item list.
