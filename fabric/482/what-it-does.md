---
plane: Fabric
spotultra_id: "482"
operation_id: Endpoint_ListMLModelEndpointVersions
capability: ml/endpoint-versions/list
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 482 — Endpoint_ListMLModelEndpointVersions

## Operation

GET `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the full list of endpoint versions that exist for one machine learning model's serving endpoint. A Fabric ML Model can have multiple named versions, and each version that has ever been given a serving endpoint carries its own endpoint state — this operation enumerates all of them for the model identified by `modelId` in one call, rather than returning a single version's detail.

The request takes only the `workspaceId` and `modelId` path parameters, plus an optional `continuationToken` query parameter to page through results when the model has many versions. The response supports pagination, so a caller with a model that has produced many versions may need multiple requests to retrieve the complete set.

Each entry in the returned list describes one version's endpoint: its status in the endpoint lifecycle, its input and output signatures (when known), its scaling behavior, and, for a version whose activation failed, the failure details. This gives a caller a single view of every version's endpoint state without querying each version individually.

## What it returns or changes

Returns an `MLModelEndpointVersions` object: a `value` array of `MLModelEndpointVersionInfo` entries plus pagination fields (`continuationToken`, `continuationUri`). Each entry includes `versionName`, `status` (one of `Deactivated`, `Activating`, `Deactivating`, `Active`, `Failed`), the version's `inputSignature` and `outputSignature` (arrays of typed, required/optional descriptors; output names may be null for unnamed tensors), its `scaleRule` (`AlwaysOn` or `AllowScaleToZero`), and `failureDetails` when the version is in the `Failed` state. This is a read operation: it does not change any tenant state. The only input parameter that alters behavior is `continuationToken`, which selects which page of results to return.

## Who can call it and at what scope

Results are scoped to the single model named by `modelId` within the workspace named by `workspaceId` — not tenant-wide. The caller must have read permission on the MLModel. Required delegated scope: `MLModel.Read.All` or `MLModel.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports pagination via `continuationToken`/`continuationUri`; a large number of versions may require multiple requests. A `429` response includes a `Retry-After` header indicating how long to wait before retrying. Common error code `NotFound` is returned when endpoint metadata cannot be retrieved.
