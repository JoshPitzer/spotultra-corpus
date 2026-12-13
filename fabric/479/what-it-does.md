---
plane: Fabric
spotultra_id: "479"
operation_id: Endpoint_ScoreMLModelEndpoint
capability: ml/model-endpoint/score
method: POST
path: /v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 479 — Endpoint_ScoreMLModelEndpoint

## Operation

POST `/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sends a batch of input data to an ML Model's default serving endpoint and returns the model's predictions for that data. The caller supplies rows of input values (as Pandas-dataset-style arrays), optionally describing their format and orientation, and the model version currently assigned as the default runs inference over them. Because model activation or scoring can take time, the API supports long-running-operation semantics, returning either the predictions directly or a pollable operation reference.

## What it returns or changes

The response is a `ScoreDataResponse` containing `formatType`, `orientation`, and `predictions` — an array of arrays holding the model's output values for each input row, matching the shape described by the endpoint's `outputSignature`. The contract reads each output value as a number. This is a computational, inference-only call: it returns a prediction result and does not create, modify, or delete any stored item, endpoint configuration, or other tenant resource. A 202 response returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking scoring that is still in progress.

## Who can call it and at what scope

The call is scoped to the single ML Model identified by `modelId` within the given workspace, and specifically to whichever version is currently assigned as that model's default endpoint version. The caller must have write permission on the MLModel. The required delegated scopes are `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Both user and service principal/managed identity callers are supported.

## Limitations

A `NotFound` error is returned if the default version cannot be found. A `BadInput` error is returned if the submitted input data is invalid, such as not matching the endpoint's expected input signature. Rate-limited responses (429) include a `Retry-After` header. The documentation says predictions can also be strings or booleans; the contract reads them as numbers only, so a response from a model that predicts text or boolean labels does not match it.
