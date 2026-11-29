---
plane: Fabric
spotultra_id: "328"
operation_id: Items_UpdateGraphModelDefinition
capability: graph/graph-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 328 — Items_UpdateGraphModelDefinition

## 1. Deploying a new graph model structure from a pipeline

A CI/CD pipeline has an updated graph model definition — new node types, edge types, or data sources — ready to promote into a target workspace. Pushing the updated definition to the existing graph model replaces its structure with the new version.

## 2. Correcting a graph model's structure

A graph model's data source configuration or node type definitions were set up incorrectly, and the team has prepared a corrected definition. Submitting the corrected definition overwrites the graph model's existing structure in place.

## 3. Restoring a graph model from a saved definition

A team previously exported a graph model's definition as a backup and now needs to restore that exact structure onto the graph model, whether to undo an unwanted change or recover from an issue. Submitting the saved definition overwrites the current structure with the restored one.
