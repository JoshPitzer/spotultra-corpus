---
plane: Fabric
spotultra_id: "323"
operation_id: Items_UpdateGraphModel
capability: graph/graph-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 323 — Items_UpdateGraphModel

## 1. Renaming a graph model

A graph model was created with a placeholder name during early prototyping, and the team now wants it to carry a clearer, production-ready display name. Updating the item's `displayName` changes what appears wherever the graph model is listed, without touching its underlying structure.

## 2. Adding a missing description

A graph model was created quickly without a description, and new team members joining the project can't tell what it represents. Updating the item's `description` gives it the missing context.

## 3. Standardizing naming across a workspace

A workspace administrator is bringing graph model names in line with a team naming convention after a review. Updating each graph model's `displayName` in turn corrects the names without recreating or restructuring any of the items.
