---
plane: Fabric
spotultra_id: "582"
operation_id: Items_DeleteSemanticModel
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 582 — Items_DeleteSemanticModel

## 1. Cleaning up a deprecated semantic model

A team retires an old semantic model after migrating its reports to a new one and calls this operation to remove the deprecated model from the workspace, using the default soft delete in case it needs to be restored briefly.

## 2. Permanently removing a semantic model with sensitive test data

A developer created a semantic model containing sensitive sample data for a one-off test and wants to be certain it cannot be recovered. They call this operation with `hardDelete=true` to permanently remove it.

## 3. Automated workspace cleanup after a project ends

A decommissioning script iterates over the semantic models tied to a finished project and deletes each one from its workspace as part of tearing down the project's Fabric resources.
