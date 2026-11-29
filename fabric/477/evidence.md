---
plane: Fabric
spotultra_id: "477"
operation_id: Items_GetMLModel
capability: ml/ml-model/get
method: GET
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 477 — Items_GetMLModel

## Spec source

`tools/sources/authoring/ml/actions/ml-model.json` — the operation located by `"x-spotultra-spotultra-id": "477"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-model.json` (spec record)

Returns properties of the specified machine learning model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the ML model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/items/get-ml-model

Required Delegated Scopes: `MLModel.Read.All` or `MLModel.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels/{mlModelId}`.
URI parameters: `workspaceId` (path, required, uuid); `mlModelId` (path, required, uuid).
Responses: 200 OK returns the `MLModel` object. 429 Too Many Requests returns a `Retry-After` header. Other status codes: `ItemNotFound` — The requested item was not found.
The sample response is a single `MLModel` object with the always-present string `type` (the item type, `MLModel` for this item) plus the optional `displayName`, `description`, `workspaceId`, `id` and `sensitivityLabel`.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels/{mlModelId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
