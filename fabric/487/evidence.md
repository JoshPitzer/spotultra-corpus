---
plane: Fabric
spotultra_id: "487"
operation_id: Endpoint_DeactivateMLModelEndpointVersion
capability: ml/endpoint-versions/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "487"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Deactivates the specified model version version." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].summary`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].description`)
Permissions: "The caller must have write permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].description`)
Required Delegated Scopes: "MLModel.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].description`)
Responses: `200 OK` ("Machine learning model endpoint deactivation completed successfully" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].responses["200"].description`)) for synchronous completion; `202 Accepted` ("Request accepted, model activation in progress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for asynchronous completion.
Error codes: `NotFound` — "Version not found" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].responses.default.description`); `UnknownError`; `Conflict` — "Model endpoint version is already deactivating" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].responses.default.description`); `BadInput` — "User Input is invalid." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate"]["post"].responses.default.description`) A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/deactivate-ml-model-endpoint-version

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate`. Path parameters: `workspaceId`, `modelId`, `name`. No request body.
