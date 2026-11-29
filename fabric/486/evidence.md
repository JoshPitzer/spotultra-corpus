---
plane: Fabric
spotultra_id: "486"
operation_id: Endpoint_ActivateMLModelEndpointVersion
capability: ml/endpoint-versions/activate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "486"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Activates the specified model version endpoint." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].summary`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].description`)
Permissions: "The caller must have write permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].description`)
Required Delegated Scopes: "MLModel.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].description`)
Responses: `200 OK` ("Machine learning model endpoint activation completed successfully" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].responses["200"].description`)) for synchronous completion; `202 Accepted` ("Request accepted, model activation in progress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for asynchronous completion. The documented example shows a `202` response.
Error codes: `NotFound` — "Version not found" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].responses.default.description`); `UnknownError`; `Conflict` — "Model endpoint version is already activating" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].responses.default.description`); `BadInput` — "User Input is invalid." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate"]["post"].responses.default.description`) A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/activate-ml-model-endpoint-version

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate`. Path parameters: `workspaceId`, `modelId`, `name`. No request body.
