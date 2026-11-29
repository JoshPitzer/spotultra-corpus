---
plane: Fabric
spotultra_id: "482"
operation_id: Endpoint_ListMLModelEndpointVersions
capability: ml/endpoint-versions/list
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 482 — Endpoint_ListMLModelEndpointVersions

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "482"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Returns a list of all machine learning model endpoint versions." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"]["get"].summary`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"]["get"].description`)
Permissions: "The caller must have read permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"]["get"].description`)
Required Delegated Scopes: "MLModel.Read.All or MLModel.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"]["get"].description`)
Error codes: `NotFound` — "Could not retrieve endpoint metadata" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"]["get"].responses.default.description`); `UnknownError`. A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/list-ml-model-endpoint-versions

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions`, with an optional `continuationToken` query parameter for paging.
Response schema `MLModelEndpointVersions` returns a `value` array of `MLModelEndpointVersionInfo` objects, each with `versionName`, `status` (`Deactivated`, `Activating`, `Deactivating`, `Active`, `Failed`), `inputSignature`, `outputSignature`, `scaleRule` (`AlwaysOn` or `AllowScaleToZero`), and `failureDetails` when a version's activation failed.
The sample response's `value` array holds one `MLModelEndpointVersionInfo` per version, each with the always-present `versionName` and `status`. In the sample, the entry with `status` `Active` carries the optional `inputSignature` and `outputSignature` arrays and `scaleRule`, and the entry with `status` `Failed` carries only `failureDetails` (`errorCode`, `message`); the contract marks all four as optional, with no condition.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+failureDetails.parameters]`
