---
plane: Fabric
spotultra_id: "580"
operation_id: Items_ListSemanticModels
capability: semantic-models/semantic-model/list
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 580 — Items_ListSemanticModels

## 1. Building a workspace inventory

A platform team is cataloging everything that lives inside a Fabric workspace ahead of a governance review. They call this operation to pull back every semantic model in the workspace, along with each one's sensitivity label and folder location, and page through with the continuation token until the full inventory is captured.

## 2. Checking for a naming collision before creating a model

A deployment script is about to create a semantic model with a specific display name. Before doing so, it lists the semantic models already in the target workspace to confirm no existing model already uses that name, avoiding a failed create call.

## 3. Finding a semantic model's ID to act on it next

An automation needs to update or delete a semantic model by name but only has the display name to go on. It lists the semantic models in the workspace, matches on `displayName`, and captures the returned `id` so it can call the get, update, or delete operation for that specific model next.
