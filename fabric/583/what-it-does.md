---
plane: Fabric
spotultra_id: "583"
operation_id: Items_GetSemanticModel
capability: semantic-models/semantic-model/get
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 583 — Items_GetSemanticModel

## Operation

GET `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the basic properties of one specific semantic model, identified by its `semanticModelId` within a specific workspace, using Fabric's modern workspace-item REST API. This returns the item's metadata only — display name, description, folder, tags, sensitivity label, and default identity — not the semantic model's internal definition (tables, measures, relationships) and not its data source connection bindings; those are separate operations.

## What it returns or changes

Returns a single `SemanticModel` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, and `defaultIdentity`. No tenant state changes — this is a read-only lookup of one item.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must have *read* permissions for that specific semantic model. The required delegated scope is `SemanticModel.Read.All`, `SemanticModel.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

If the semantic model doesn't exist, the call returns an `ItemNotFound` error. A 429 response includes a `Retry-After` header. No other limitations are stated.
