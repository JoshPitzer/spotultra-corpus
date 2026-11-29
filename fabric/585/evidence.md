---
plane: Fabric
spotultra_id: "585"
operation_id: Items_BindSemanticModelConnection
capability: semantic-models/semantic-model/bind-connection
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 585 — Items_BindSemanticModelConnection

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "585"` on the Fabric plane. No Power BI-plane counterpart to this operation appears in this same spec file; the file's Power BI operations cover list/create/get/update/delete of datasets and dataset-to-dataflow lineage links, not connection binding.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Permissions: the caller must be the owner of the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection"]["post"].description`)
Limitations: this API does not support bulk operations; to bind multiple data source references of a semantic model, the user must submit multiple bindConnection requests. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection"]["post"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/bind-semantic-model-connection

Binds a semantic model data source reference to a data connection. This API can also be used to unbind data source references.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection`.
Request body (`BindSemanticModelConnectionRequest`): `connectionBinding` (required, `ConnectionBinding` object with `id` — the connection's object ID, `connectivityType` — one of `ShareableCloud`, `PersonalCloud`, `OnPremisesGateway`, `OnPremisesGatewayPersonal`, `VirtualNetworkGateway`, `StreamingVirtualNetworkGateway`, `Automatic`, or `None` to unbind — and `connectionDetails` — `type` and `path`).
Response: 200 OK, no body.
Documented error codes: `ItemNotFound` — the requested semantic model was not found; `InvalidRequest` — invalid bind semantic model connection request.
429 Too Many Requests returns a `Retry-After` header.
