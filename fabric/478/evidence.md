---
plane: Fabric
spotultra_id: "478"
operation_id: Items_UpdateMLModel
capability: ml/ml-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 478 — Items_UpdateMLModel

## Spec source

`tools/sources/authoring/ml/actions/ml-model.json` — the operation located by `"x-spotultra-spotultra-id": "478"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-model.json` (spec record)

Updates the properties of the specified machine learning model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the ML model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["patch"].description`)
Limitations: "MLModel display name cannot be changed." (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/items/update-ml-model

Required Delegated Scopes: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels/{mlModelId}`.
URI parameters: `workspaceId` (path, required, uuid); `mlModelId` (path, required, uuid).
Request body `UpdateMLModelRequest`: `description` (optional, string, max 256 characters) — the only updatable field.
Responses: 200 OK returns the updated `MLModel`. 429 Too Many Requests returns a `Retry-After` header. Other status codes: `ItemNotFound`, `InvalidRequest` — Invalid update request.
Sample request updates only `description`; sample response (200) returns the `MLModel` with the new description and its unchanged `displayName`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `mlModel.UpdateMLModelRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send `description`.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels/{mlModelId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
