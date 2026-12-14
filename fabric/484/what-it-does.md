---
plane: Fabric
spotultra_id: "484"
operation_id: Endpoint_GetMLModelEndpointVersion
capability: ml/endpoint-versions/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 484 — Endpoint_GetMLModelEndpointVersion

## Operation

GET `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retrieves the endpoint detail for one specific, named version of a machine learning model, identified by the `name` path parameter alongside the `workspaceId` and `modelId`. Where listing endpoint versions returns every version at once, this operation targets exactly one version and returns everything known about that version's endpoint.

A version whose endpoint has never been enabled, or was enabled and later disabled, is reported with a `Deactivated` status — this operation distinguishes that from a version that is currently activating, active, deactivating, or has failed to activate.

## What it returns or changes

Returns an `MLModelEndpointVersionInfo` object for the named version: `versionName`, `status` (`Deactivated`, `Activating`, `Deactivating`, `Active`, or `Failed`), `inputSignature` and `outputSignature` (each an array of typed fields marked required or not; output names may be null for unnamed tensors), the endpoint's `scaleRule` (`AlwaysOn` or `AllowScaleToZero`), and, for a version in the `Failed` state, `failureDetails` describing the error. A version that has never had a working activation, such as one that failed for an unsupported model type, may return only `versionName`, `status`, and `failureDetails` without signatures or a scale rule. This is a read operation; it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single named version of the single model identified in the path, within the given workspace — not the whole model's set of versions and not tenant-wide. The caller must have read permission on the MLModel. Required delegated scope: `MLModel.Read.All` or `MLModel.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

None stated beyond standard rate limiting: a `429` response includes a `Retry-After` header. The common error `NotFound` is returned when endpoint metadata for the named version cannot be retrieved.
