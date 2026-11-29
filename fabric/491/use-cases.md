---
plane: Fabric
spotultra_id: "491"
operation_id: Items_DeleteMountedDataFactory
capability: data-factory/mounted-data-factory/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 491 — Items_DeleteMountedDataFactory

## 1. Removing an obsolete mounted data factory

A workspace owner reviews their mounted data factories and finds one pointing at a data factory that has been retired in Azure. They call this operation with the item's ID to remove it from the workspace, using a soft delete so it can still be recovered if needed.

## 2. Cleaning up after a mistaken mount

Someone mounted the wrong Azure Data Factory into a workspace by accident. They call this operation right away with the mistaken item's ID to remove it before anyone else in the workspace notices it.

## 3. Permanently purging a mounted data factory for compliance

An administrator needs to permanently remove a mounted data factory item so that no trace of it remains recoverable, in line with a data-retention policy. They call this operation with `hardDelete` set to true for that item's ID.
