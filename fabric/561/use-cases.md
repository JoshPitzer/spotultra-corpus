---
plane: Fabric
spotultra_id: "561"
operation_id: Items_DeleteReflex
capability: reflexes/reflex/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 561 — Items_DeleteReflex

## 1. Decommissioning a retired monitoring process

A business process that a Reflex item was monitoring has been retired, and the item is no longer needed. Deleting the Reflex item removes it from the workspace, by default in a recoverable, soft-deleted way.

## 2. Permanently removing a test Reflex item

A developer created a throwaway Reflex item while testing a new alert configuration and wants it gone for good, with no chance of it being recovered later. Calling delete with `hardDelete` set to true removes it permanently.

## 3. Cleaning up duplicate items after a migration

After migrating alerting configurations into new Reflex items, the old duplicate items are left behind in the workspace. Deleting each one by its ID, once confirmed obsolete, clears the workspace of the leftovers.
