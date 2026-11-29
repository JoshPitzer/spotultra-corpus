---
plane: Fabric
spotultra_id: "607"
operation_id: Items_GetSparkJobDefinition
capability: spark/spark-job-definition/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 607 — Items_GetSparkJobDefinition

## 1. Confirming a spark job definition's current metadata before acting on it

An automation step has the ID of a spark job definition from an earlier call and needs to confirm its current display name and OneLake root path before proceeding with a downstream action. This operation returns exactly that item's up-to-date properties.

## 2. Checking whether a sensitivity label is applied to a specific item

A compliance check needs to verify whether a particular spark job definition carries a sensitivity label. Getting the item by its ID surfaces the `sensitivityLabel` field directly.

## 3. Verifying an item still exists after a batch operation

After a script processes a list of spark job definition IDs, it re-checks one specific item to confirm it wasn't deleted or renamed in the meantime. This operation either returns the current properties or an `ItemNotFound` error if the item is gone.
