---
plane: Fabric
spotultra_id: "483"
operation_id: Endpoint_DeactivateAllMLModelEndpointVersions
capability: ml/endpoint-versions/deactivate-all
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "483"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Deactivates the specified machine learning model and its version's endpoints." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].summary`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].description`)
Permissions: "The caller must have write permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].description`)
Required Delegated Scopes: "MLModel.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].description`)
Responses: `200 OK` when the request completes synchronously; `202 Accepted` ("model activation in progress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers when the deactivation runs asynchronously as a long-running operation.
Error codes: `UnknownError`; `Conflict` — "An operation is already is proress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].responses.default.description`); `BadInput` — "User Input is invalid." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll"]["post"].responses.default.description`) A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/deactivate-all-ml-model-endpoint-versions

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll`. Takes only `workspaceId` and `modelId` path parameters — no request body.
