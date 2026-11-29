---
plane: Fabric
spotultra_id: "412"
operation_id: Items_DeleteLakehouse
capability: lakehouse/lakehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 412 — Items_DeleteLakehouse

## 1. Cleaning up a finished project's temporary lakehouse

A team created a lakehouse for a short-lived experiment and the project has since concluded. Deleting that lakehouse by ID removes it from the workspace so it no longer clutters the inventory or consumes storage unnecessarily.

## 2. Recovering from a mistaken lakehouse creation

Someone accidentally created a lakehouse with the wrong name or in the wrong workspace and wants it gone, but wants the option to recover it if that turns out to be a mistake. Deleting it without the hard-delete flag soft-deletes the lakehouse where the feature is supported, leaving room for recovery.

## 3. Permanently purging sensitive test data

A lakehouse was used to hold data that must not persist anywhere, even in a recoverable state. Deleting it with `hardDelete` set to true permanently removes the lakehouse so it cannot be restored.
