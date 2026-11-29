---
plane: Fabric
spotultra_id: "584"
operation_id: Items_UpdateSemanticModel
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 584 — Items_UpdateSemanticModel

## Operation

PATCH `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the basic metadata of one specific semantic model — its `displayName`, its `description`, or both — using Fabric's modern workspace-item REST API. The request body is narrowly scoped to exactly these two fields; it cannot change the semantic model's internal definition (tables, measures, relationships), its data source connection bindings, its folder, or its sensitivity label. Those are handled by separate, dedicated operations.

## What it returns or changes

Changes the target semantic model's `displayName` and/or `description` in place. The 200 OK response returns the updated `SemanticModel` object reflecting the new values.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must have *read and write* permissions for that specific semantic model. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

If the semantic model doesn't exist, the call returns `ItemNotFound`; an invalid update request returns `InvalidRequest`. A 429 response includes a `Retry-After` header. Beyond the narrow field set accepted (`displayName`, `description`), no other limitations are stated.
