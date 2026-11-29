---
plane: Fabric
spotultra_id: "586"
operation_id: Items_GetSemanticModelDefinition
capability: semantic-models/semantic-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 586 — Items_GetSemanticModelDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the full public definition of a specific semantic model — its underlying TMDL or TMSL model description, including tables, columns, measures, and relationships — rather than just the item's basic metadata (display name, description, folder, and so on). Although this is a read operation, the call is made with HTTP POST rather than GET, and it supports long-running operations: retrieving a large definition can take time, so the service may return a 202 Accepted response while the caller polls for completion.

The `format` query parameter selects whether the definition parts are returned in TMDL (the default) or TMSL format. The sensitivity label applied to the semantic model item is explicitly not part of the returned definition — it must be read via the properties (get) operation instead.

## What it returns or changes

Returns a `SemanticModelDefinitionResponse` containing a `definition` object with a `parts` array; each part has a `path` (such as `definition/model.tmdl`), a base64-encoded `payload`, and a `payloadType`. No tenant state changes — this is a read-only retrieval, even though it uses POST.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must have *read and write* permissions for the semantic model — a stricter requirement than the plain *read* permission needed to fetch basic properties. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

This API is blocked for a semantic model that has an encrypted sensitivity label. If the operation isn't supported for the item, the response is `OperationNotSupportedForItem`. Retrieval may return 202 Accepted while processing continues, requiring the caller to poll.
