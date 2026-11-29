---
plane: Fabric
spotultra_id: "587"
operation_id: Items_UpdateSemanticModelDefinition
capability: semantic-models/semantic-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 587 — Items_UpdateSemanticModelDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overrides the entire internal definition (tables, columns, measures, relationships — the TMDL or TMSL parts) of an existing semantic model with a new one supplied in the request. This is a full replacement of the model's structural content, not an incremental patch, and it's a completely different field set from the basic update operation, which only changes `displayName` and `description` and never touches the model's internal structure. Like retrieving a definition, this call supports long-running operations, since applying a large new definition can take time.

The optional `updateMetadata` query parameter lets a `.platform` file included in the submitted definition also update the item's basic metadata as a side effect of the definition update — otherwise, only the definition itself changes. Updating the definition explicitly does not affect the semantic model's sensitivity label.

## What it returns or changes

Replaces the target semantic model's internal definition with the one supplied in the request body. A 200 OK response means the update completed; a 202 Accepted response means the update is still being applied, and the caller polls the returned operation to confirm completion.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must have *read and write* permissions for the semantic model. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

If the operation isn't supported for the item, the response is `OperationNotSupportedForItem`; a malformed definition payload returns `CorruptedPayload`. A 429 response includes a `Retry-After` header.
