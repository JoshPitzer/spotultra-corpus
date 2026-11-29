---
plane: Fabric
spotultra_id: "287"
operation_id: Items_DeleteEventstream
capability: eventstream/eventstream/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 287 — Items_DeleteEventstream

## 1. Decommissioning a finished project's eventstream

A project has wrapped up and its eventstream is no longer feeding any downstream process. Deleting the eventstream by its ID removes it from the workspace so it stops cluttering the item list and consuming any associated resources.

## 2. Permanently removing a test eventstream

A developer created a throwaway eventstream while experimenting and wants it gone for good, with no possibility of recovery. Requesting a hard delete on that eventstream's ID permanently removes it.

## 3. Recoverably removing an eventstream pending confirmation

A workspace owner wants to remove an eventstream that might still be needed, and prefers the safety net of recovery if the removal turns out to be premature. Deleting without requesting a hard delete soft-deletes the item where the item type supports it.
