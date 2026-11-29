---
plane: Fabric
spotultra_id: "273"
operation_id: Items_DeleteEventSchemaSet
capability: event-schema-sets/event-schema-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 273 — Items_DeleteEventSchemaSet

## 1. Cleaning up an EventSchemaSet after a project ends

A team wraps up a short-lived project and wants to remove the EventSchemaSet it created for testing, since it's no longer needed. Deleting the item by its ID removes it from the workspace, freeing up the item name and reducing clutter.

## 2. Permanently deleting an EventSchemaSet for compliance

An organization's data-retention policy requires that a decommissioned EventSchemaSet be permanently and irreversibly removed, not just hidden or recoverable. Deleting the item with the hard-delete option set ensures it cannot be restored afterward.

## 3. Removing a mistakenly created EventSchemaSet

A user accidentally creates an EventSchemaSet with the wrong configuration and wants it gone immediately so it doesn't cause confusion. Deleting the item by its ID removes it from the workspace listing right away.
