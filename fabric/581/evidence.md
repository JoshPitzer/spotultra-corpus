---
plane: Fabric
spotultra_id: "581"
operation_id: Items_CreateSemanticModel
capability: semantic-models/semantic-model/create
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 581 — Items_CreateSemanticModel

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "581"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/semanticModels"]["post"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/create-semantic-model

Creates a semantic model in the specified workspace. This API supports long running operations (LRO).
This API requires a definition.
Limitations: to create a semantic model, the user must have the appropriate license (see Microsoft Fabric license types).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels`.
Request body (`CreateSemanticModelRequest`): `definition` (optional, `SemanticModelDefinition` — parts with path/payload/payloadType; the spec copy and contract make it one of three creation modes, beside `creationPayload` and sending neither), `displayName` (required), `description` (optional, max 256 characters), `folderId` (optional; workspace root is used if omitted), `sensitivityLabelSettings` (optional), `creationPayload` (optional).
Responses: 201 Created returns the created `SemanticModel`; 202 Accepted means provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling the long-running operation.
Documented error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.
429 Too Many Requests returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[definition.parts].required`
- `body.members[+creationPayload.oneLakeTables]`
- `body.required_wrappers`
- `response.variants[201].members[+logicalId]`
