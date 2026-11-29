---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## Spec source

`tools/sources/authoring/ml/actions/model-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "481"` on the Fabric plane.

Note: the spec's path segment is `mlmodels` (lowercase), not `mlModels` — confirmed both in the spec's `x-spotultra-full-path` and in the Microsoft documentation's HTTP interface line below.

## Documentation sources

### `tools/sources/authoring/ml/actions/model-endpoint.json` (spec record)

Updates the default version of the specified model. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["patch"].summary`)
Permissions: the caller must have write permission on the MLModel. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["patch"].description`)
Required Delegated Scopes: MLModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/update-ml-model-endpoint

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint`.
Request body (`UpdateMLModelEndpointRequest`): `defaultVersionName` (string) — the model version to assign as the default; `defaultVersionAssignmentBehavior` (`EndpointDefaultVersionConfigurationPolicy`: `StaticallyConfigured` or `NotConfigured`).
200 response ("Endpoint updated.") returns the resulting `MLModelEndpoint` object, reflecting the new `defaultVersionName`, `defaultVersionAssignmentBehavior`, and refreshed `defaultVersionInfo` (status, signatures, scale rule, or failure details for the newly assigned version).
Other error codes: `NotFound` — version not found; `UnknownError`; `Conflict` — an operation is already in progress; `BadInput` — user input is invalid.

## Response contract — an endpoint with no default version

This operation returns the same captured ML endpoint object as fabric/480 and declares it the same
way: `defaultVersionName` is optional and `defaultVersionInfo` is a nullable, optional container,
because an unconfigured endpoint has no default version (see fabric/480).
`defaultVersionAssignmentBehavior` stays required, the version-info child shape is as captured,
and no default is inferred when the service reports no versions.

On an endpoint with no default version this PATCH is refused with the business-logic `400` "If no
default version is specified, DefaultVersionAssignmentBehavior must be set to NotConfigured".

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+defaultVersionInfo.failureDetails.parameters]`
