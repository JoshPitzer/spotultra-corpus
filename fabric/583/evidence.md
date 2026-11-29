---
plane: Fabric
spotultra_id: "583"
operation_id: Items_GetSemanticModel
capability: semantic-models/semantic-model/get
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 583 — Items_GetSemanticModel

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "583"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns properties of the specified semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["get"].description`)
Required Delegated Scopes: SemanticModel.Read.All or SemanticModel.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/get-semantic-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}`.
Response `SemanticModel` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, `defaultIdentity`.
429 Too Many Requests returns a `Retry-After` header.
Documented error: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
