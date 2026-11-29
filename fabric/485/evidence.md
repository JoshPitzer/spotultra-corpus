---
plane: Fabric
spotultra_id: "485"
operation_id: Endpoint_UpdateMLModelEndpointVersion
capability: ml/endpoint-versions/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "485"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Update machine learning model endpoint version configuration." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].summary`)
Permissions: "The caller must have write permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].description`)
Required Delegated Scopes: "MLModel.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].description`)
Limitations: "Only machine learning model endpoint versions which are enabled can be updated." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].description`)
Error codes: `NotFound` — "Version not found" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].responses.default.description`); `UnknownError`; `Conflict` — "An operation is already is proress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].responses.default.description`); `BadInput` — "User Input is invalid." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["patch"].responses.default.description`) A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/update-ml-model-endpoint-version

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}`. Path parameters: `workspaceId`, `modelId`, `name`.
Request body (`UpdateMLModelEndpointVersionRequest`): a single optional field, `scaleRule` (`AlwaysOn` or `AllowScaleToZero`).
The sample request body carries only the optional `scaleRule` member (`AlwaysOn` or `AllowScaleToZero`); the sample response returns the full `MLModelEndpointVersionInfo` for the version, with `scaleRule` set to the requested value alongside its unchanged `status`, `versionName`, `inputSignature`, and `outputSignature`.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+failureDetails.parameters]`
