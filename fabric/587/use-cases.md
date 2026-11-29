---
plane: Fabric
spotultra_id: "587"
operation_id: Items_UpdateSemanticModelDefinition
capability: semantic-models/semantic-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 587 — Items_UpdateSemanticModelDefinition

## 1. Deploying a new measure to production

A modeler adds a new DAX measure to a semantic model's definition in a dev environment. Once tested, a deployment pipeline pushes the updated TMDL definition to the production semantic model with this operation.

## 2. Syncing a semantic model with source control

A team manages its semantic model's TMDL files in Git. After merging a schema change, a CI job calls this operation to push the latest definition from the repository into the corresponding Fabric semantic model.

## 3. Refreshing metadata alongside a definition change

A deployment includes an updated `.platform` file describing the item's folder placement along with the new definition. The pipeline sets `updateMetadata=true` so both the definition and the item's metadata are refreshed in the same call.
