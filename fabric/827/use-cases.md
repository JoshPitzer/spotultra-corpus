---
plane: Fabric
spotultra_id: "827"
operation_id: Items_BulkImportItemDefinitions
capability: fabric-items/bulk/import-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkImportDefinitions
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 827 — Items_BulkImportItemDefinitions

## 1. Promoting content from development to test

A pipeline exports the development workspace with fabric/826, then calls this operation on the test workspace with the returned `definitionParts`. When it gets a 202 it polls fabric/91 and reads the result with fabric/92, then checks each `operationStatus` in `importItemDefinitionsDetails`.

## 2. Updating existing items by name

A team imports definitions that carry no logical ids into a workspace where items with the same names already exist. Setting `options.allowPairingByName` to true makes the import update those items instead of failing with a duplicate name conflict.

## 3. Ordering a deployment with a deployment plan (beta)

A release engineer has a deployment plan item in the target workspace, found with fabric/774. They call this operation with `beta=true` and `options.deploymentPlan` set to `ByLogicalId` with the plan's logical id, so the plan orders the items and runs its pre- and post-deployment actions.
