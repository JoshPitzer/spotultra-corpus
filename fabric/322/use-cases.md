---
plane: Fabric
spotultra_id: "322"
operation_id: Items_GetGraphModel
capability: graph/graph-model/get
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 322 — Items_GetGraphModel

## 1. Confirming a graph model's details before using it

Someone has a graph model's ID from a previous operation or a saved reference and wants to confirm its display name and description before proceeding to use it. Retrieving the item by ID returns its current properties directly.

## 2. Checking a graph model's sensitivity label

A user needs to know whether a specific graph model carries a sensitivity label before sharing results derived from it. Fetching the graph model by ID surfaces its `sensitivityLabel` field.

## 3. Verifying a graph model still exists

An automated process holds a stored reference to a graph model's ID and needs to confirm the item hasn't been deleted before attempting further operations against it. Requesting the item by ID either returns its properties or fails with an ItemNotFound error, confirming its state.
