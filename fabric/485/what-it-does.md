---
plane: Fabric
spotultra_id: "485"
operation_id: Endpoint_UpdateMLModelEndpointVersion
capability: ml/endpoint-versions/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

## Operation

PATCH `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the configuration of one specific, named version's endpoint for a machine learning model. The only configurable value the spec exposes for this operation is the endpoint's `scaleRule` — whether the version's serving compute stays `AlwaysOn` or is allowed to scale to zero (`AllowScaleToZero`) when idle. This operation changes that configuration for the named version; it does not touch the version's activation status, its input/output signatures, or any other version of the model.

The operation is restricted to versions whose endpoints are already enabled: only a version that is already reachable through an endpoint can have its configuration updated. Whether a given field is included or omitted in the request body determines whether that field's current value changes.

## What it returns or changes

Changes the named version's endpoint `scaleRule` to the value supplied in the request body. Returns the updated `MLModelEndpointVersionInfo` for that version: `versionName`, `status`, `inputSignature`, `outputSignature`, and the now-updated `scaleRule`. If the version is in a failed state, `failureDetails` is also returned. This does not activate or deactivate the version — its `status` field reflects whatever state it was already in.

## Who can call it and at what scope

The change is scoped to the single named version of the single model identified in the path, within the given workspace — it does not affect any other version. The caller must have write permission on the MLModel. Required delegated scope: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Only endpoint versions that are already enabled can be updated. Common error `NotFound` is returned if the named version doesn't exist; `Conflict` if another operation on the version is already in progress; `BadInput` for invalid input. A `429` response includes a `Retry-After` header.
