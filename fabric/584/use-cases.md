---
plane: Fabric
spotultra_id: "584"
operation_id: Items_UpdateSemanticModel
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 584 — Items_UpdateSemanticModel

## 1. Renaming a semantic model after a project reorg

A team renaming its projects updates the `displayName` of a semantic model to match the new project name, without touching the model's tables or measures.

## 2. Adding a clearer description for discoverability

A data steward notices a semantic model has no description, making it hard for others to know what it contains. They call this operation to set a clear `description` so the model is easier to find and understand in workspace listings.

## 3. Standardizing naming conventions across a workspace

As part of a naming-convention cleanup, a script iterates over semantic models and calls this operation to adjust each `displayName` to match the team's new naming standard.
