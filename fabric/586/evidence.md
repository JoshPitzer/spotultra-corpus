---
plane: Fabric
spotultra_id: "586"
operation_id: Items_GetSemanticModelDefinition
capability: semantic-models/semantic-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 586 — Items_GetSemanticModelDefinition

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "586"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

When you get a semantic model's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition"]["post"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for a semantic model with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/get-semantic-model-definition

Returns the specified semantic model public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition`, with optional query parameter `format` (`TMDL` or `TMSL`, case sensitive; default `TMDL`). Despite retrieving data, the call is made with the HTTP POST method, not GET.
Responses: 200 OK returns a `SemanticModelDefinitionResponse` with a `definition` object containing `parts` (each with `path`, `payload`, `payloadType`); 202 Accepted means retrieval is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling.
Documented error: `OperationNotSupportedForItem` — operation not supported for the requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
