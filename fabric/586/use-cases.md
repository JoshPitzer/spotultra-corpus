---
plane: Fabric
spotultra_id: "586"
operation_id: Items_GetSemanticModelDefinition
capability: semantic-models/semantic-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 586 — Items_GetSemanticModelDefinition

## 1. Exporting a semantic model to source control

A team wants to track semantic model changes in version control. They call this operation to pull the current TMDL definition and commit it to a Git repository as part of a source-control workflow.

## 2. Comparing definitions across two workspaces

Before promoting a semantic model from a dev workspace to a test workspace, an engineer retrieves the definition from each and diffs the TMDL parts to confirm exactly what would change.

## 3. Auditing a semantic model's structure before making changes

A data steward wants to understand the tables and measures currently defined in a semantic model before deciding how to restructure it, so they retrieve the full definition to review offline.
