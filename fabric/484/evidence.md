---
plane: Fabric
spotultra_id: "484"
operation_id: Endpoint_GetMLModelEndpointVersion
capability: ml/endpoint-versions/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 484 — Endpoint_GetMLModelEndpointVersion

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "484"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Returns information about the specified MLModel endpoint version." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["get"].summary`)
"For machine learning model versions where endpoints have never been enabled, or have been disabled after enabling, the status would be 'deactivated'." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["get"].description`)
Permissions: "The caller must have read permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["get"].description`)
Required Delegated Scopes: "MLModel.Read.All or MLModel.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["get"].description`)
Error codes: `NotFound` — "Could not retrieve endpoint metadata" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"]["get"].responses.default.description`); `UnknownError`. A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/get-ml-model-endpoint-version

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}`. Path parameters: `workspaceId`, `modelId`, and `name` (the MLModel version name).
Response schema `MLModelEndpointVersionInfo` includes `versionName`, `status`, `inputSignature`, `outputSignature`, `scaleRule`, and `failureDetails`.
Two documented examples: one returns a version with `versionName`, `status`, the `inputSignature` and `outputSignature` arrays (entries of `type`, `name` and `required`) and `scaleRule`, and one for a version whose activation failed returns only `versionName`, `status` and `failureDetails` (string `errorCode` and `message`), whose `errorCode` is `InvalidInput` because tensor-based models are not yet supported.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+failureDetails.parameters]`
