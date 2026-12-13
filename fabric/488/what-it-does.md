---
plane: Fabric
spotultra_id: "488"
operation_id: Endpoint_ScoreMLModelEndpointVersion
capability: ml/endpoint-versions/score
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

## Operation

POST `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Sends input data to one specific, named version of a machine learning model's endpoint and gets back the model's predictions for that data. This is the operation that actually exercises the model: it supplies rows of input values in the request body and receives corresponding predicted output values in the response, using the version identified in the path. Because generating predictions can take time depending on the size of the input and the model, scoring is a long-running operation: the call may complete immediately or return a status that must be polled until the results are ready.

The input is supplied as `inputs`, an array of dataset-style rows that can contain strings, numbers, integers, and booleans, together with an optional `formatType` (only `dataframe` is defined) and an optional `orientation` describing how the rows are laid out (`split`, `values`, `record`, `index`, or `table`).

## What it returns or changes

On synchronous completion, returns a `ScoreDataResponse` with `formatType`, `orientation`, and `predictions` — an array with one row per input row, each row an array of the model's output values, which the contract reads as numbers. When scoring runs asynchronously, a `202 Accepted` response is returned instead, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the operation. This operation computes and returns a result from the data supplied in the request; nothing in its description or schema indicates that it changes any stored property of the model, the version, or any other tenant resource — the version's own status, scaling configuration, and signatures are unaffected by a scoring call.

## Who can call it and at what scope

The call is scoped to the single named version of the single model identified in the path, within the given workspace. The caller must have write permission on the MLModel, and the required delegated scope is `MLModel.ReadWrite.All` or `Item.ReadWrite.All` — there is no read-only scope alternative for this operation, unlike the list and get operations for endpoint versions. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports the long-running-operation pattern; a `202 Accepted` response must be polled via `Location`/`x-ms-operation-id` to retrieve the final predictions. A `429` response includes a `Retry-After` header. Common error `NotFound` is returned if the named version doesn't exist. The documentation does not state whether the targeted version must already be `Active`, though a version that has never been activated has no serving compute to score against. The documentation says predictions can also be strings or booleans; the contract reads them as numbers only, so a response from a model that predicts text or boolean labels does not match it.
