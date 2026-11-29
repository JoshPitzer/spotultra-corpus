---
plane: Fabric
spotultra_id: "587"
operation_id: Items_UpdateSemanticModelDefinition
capability: semantic-models/semantic-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 587 — Items_UpdateSemanticModelDefinition

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "587"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Updating the semantic model's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/update-semantic-model-definition

Overrides the definition for the specified semantic model. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition`, with optional query parameter `updateMetadata` (boolean) — when `true` and a `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateSemanticModelDefinitionRequest`): `definition` (required, `SemanticModelDefinition` — parts with path/payload/payloadType).
Responses: 200 OK means the update completed; 202 Accepted means the update is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling.
Documented error codes: `OperationNotSupportedForItem`, `CorruptedPayload` — the provided payload is corrupted.
429 Too Many Requests returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+options.allowPurgeData]`
