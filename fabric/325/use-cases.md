---
plane: Fabric
spotultra_id: "325"
operation_id: Items_GetGraphModelDefinition
capability: graph/graph-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 325 — Items_GetGraphModelDefinition

## 1. Exporting a graph model for version control

A team wants to keep a graph model's structure under source control as part of a CI/CD process. Retrieving the definition returns the graph type, graph definition, data sources, and styling configuration as encoded parts that can be committed and tracked over time.

## 2. Comparing environments before a promotion

Before promoting a graph model from a development workspace to production, a team wants to confirm exactly what structure and data sources are defined in the development version. Fetching the definition gives them the full structural detail to compare against the target environment.

## 3. Cloning a graph model's structure into a new workspace

A team needs a new workspace to have a graph model with the same node types, edge types, and data source configuration as one that already exists elsewhere. Retrieving the source graph model's definition provides the exact structure needed to recreate it.
