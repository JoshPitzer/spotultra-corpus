---
plane: Fabric
spotultra_id: "405"
operation_id: Items_DeleteKQLQueryset
capability: kql/kql-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 405 — Items_DeleteKQLQueryset

## 1. Cleaning up an outdated saved query set

A workspace has accumulated KQL querysets that were used for a completed investigation and are no longer needed. Deleting the queryset removes it from the workspace, using the default soft-delete behavior so it stays recoverable for a time.

## 2. Removing a queryset created by mistake

Someone accidentally created a KQL queryset with the wrong name or in the wrong workspace and wants it gone right away. Deleting it, optionally with a hard delete, clears it out immediately.

## 3. Permanently retiring a query set that must not come back

A KQL queryset contained sensitive exploratory queries tied to a project that has been shut down, and the item must be permanently unrecoverable. Deleting it with `hardDelete` set to true ensures it cannot later be restored.
