---
plane: Fabric
spotultra_id: "321"
operation_id: Items_DeleteGraphModel
capability: graph/graph-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 321 — Items_DeleteGraphModel

## 1. Removing an obsolete graph model

A team finished a graph analytics project and the graph model built for it is no longer needed. They delete the GraphModel item by ID to keep the workspace clean of unused items.

## 2. Correcting a mistakenly created graph model

Someone created a GraphModel with the wrong display name or in the wrong folder and wants to start over rather than fix it in place. Deleting the item removes it so a correctly configured one can be created instead.

## 3. Permanently purging a graph model

A workspace administrator needs a specific graph model gone for good, with no chance of recovery, for compliance or data-cleanup reasons. Requesting a hard delete on that graph model's ID removes it permanently.
