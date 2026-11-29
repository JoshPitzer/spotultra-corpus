---
plane: Fabric
spotultra_id: "582"
operation_id: Items_DeleteSemanticModel
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 582 — Items_DeleteSemanticModel

## Operation

DELETE `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one specific semantic model item from a Fabric workspace, using Fabric's modern workspace-item REST API. By default the item is soft-deleted where the item type supports it, meaning it may be recoverable for a period rather than being immediately and permanently destroyed. The caller can instead request a hard delete with the `hardDelete=true` query parameter, which permanently removes the item with no recovery path.

## What it returns or changes

Removes the semantic model item from the workspace, changing tenant state by deleting it (soft or hard, depending on the `hardDelete` parameter). The response is 200 OK with no body — there is nothing further returned about the deleted item.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must have *write* permissions for that specific semantic model. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

Soft deletion may not be available or supported for every item type or tenant configuration; documented error conditions include the feature not being available, not being supported for the item type, being disabled by a tenant admin, or the item or its parent being in an invalid state for soft deletion. If the semantic model doesn't exist, the call returns `ItemNotFound`. A 429 response includes a `Retry-After` header.
