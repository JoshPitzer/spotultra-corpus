---
plane: Fabric
spotultra_id: "480"
operation_id: Endpoint_GetMLModelEndpoint
capability: ml/model-endpoint/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 480 — Endpoint_GetMLModelEndpoint

## Spec source

`tools/sources/authoring/ml/actions/model-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "480"` on the Fabric plane.

Note: the spec's path segment is `mlmodels` (lowercase), not `mlModels` — confirmed both in the spec's `x-spotultra-full-path` and in the Microsoft documentation's HTTP interface line below.

## Documentation sources

### `tools/sources/authoring/ml/actions/model-endpoint.json` (spec record)

Returns properties of the specified machine learning model's endpoint. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["get"].summary`)
Permissions: the caller must have read permission on the MLModel. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["get"].description`)
Required Delegated Scopes: MLModel.Read.All or MLModel.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/get-ml-model-endpoint

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint`.
200 response schema is `MLModelEndpoint`, containing `defaultVersionAssignmentBehavior` (`StaticallyConfigured` or `NotConfigured`), `defaultVersionName` (a string identifying the model version currently assigned as default), and `defaultVersionInfo` (an `MLModelEndpointVersionInfo` object with `versionName`, `status` — Deactivated, Activating, Deactivating, Active, or Failed — `inputSignature`, `outputSignature`, `scaleRule`, and `failureDetails` when activation failed). The object models exactly one default version's endpoint state, not a collection of versions.
Other error codes: `NotFound` — could not retrieve endpoint metadata; `UnknownError`.

## Response contract — an endpoint with no default version

Microsoft can hold an endpoint record for an ML model with nothing registered on it. For such an
unconfigured endpoint fabric/482 returns `200` with `value: []`, fabric/481's PATCH is refused
with the business-logic `400` "If no default version is specified,
DefaultVersionAssignmentBehavior must be set to NotConfigured", and this read answers `200` with
no value for `defaultVersionName`.

`defaultVersionName` is therefore optional and `defaultVersionInfo` is a nullable, optional
container. `defaultVersionAssignmentBehavior` stays required. When `defaultVersionInfo` is present
its declared child shape still validates in full; when the service reports no versions, no default
is inferred or synthesized.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+defaultVersionInfo.failureDetails.parameters]`
