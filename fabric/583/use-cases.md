---
plane: Fabric
spotultra_id: "583"
operation_id: Items_GetSemanticModel
capability: semantic-models/semantic-model/get
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 583 — Items_GetSemanticModel

## 1. Confirming a semantic model's sensitivity label

Before running a downstream compliance check, a script retrieves a specific semantic model by ID to confirm the `sensitivityLabel` currently applied to it.

## 2. Verifying a semantic model exists before scheduling work

An orchestration job that runs periodic maintenance on a known semantic model first calls this operation to confirm the item still exists and fetch its current `displayName`, so it can log an accurate report even if the model was renamed since the job was configured.

## 3. Refreshing cached metadata for one item

A catalog application that already has a semantic model's ID cached wants to refresh just that one entry's metadata — description, folder, tags — without re-listing every semantic model in the workspace.
