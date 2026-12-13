---
plane: Fabric
spotultra_id: "479"
operation_id: Endpoint_ScoreMLModelEndpoint
capability: ml/model-endpoint/score
method: POST
path: /v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 479 — Endpoint_ScoreMLModelEndpoint

## Spec source

`tools/sources/authoring/ml/actions/model-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "479"` on the Fabric plane.

Note on `is_write`: the spec and documentation describe this operation only as scoring input data and returning predictions; no stored, tenant-persisted state is described as changing as a result. It requires a write-capable delegated scope (`MLModel.ReadWrite.All` or `Item.ReadWrite.All`) rather than a read-only one, but the operation itself is a computational/inference call, not a mutation of any stored resource — `is_write` is set to `false` on that basis.

## Documentation sources

### `tools/sources/authoring/ml/actions/model-endpoint.json` (spec record)

Scores input data using the default version of the endpoint and returns results. (`paths["/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score"]["post"].description`)
Permissions: the caller must have write permission on the MLModel. (`paths["/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score"]["post"].description`)
Required Delegated Scopes: MLModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/score-ml-model-endpoint

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score`.
Request body (`ScoreDataRequest`): `inputs` (required, array of arrays) — machine learning inputs to score, as Pandas-dataset-style arrays of strings, numbers, integers, and booleans; `formatType` (optional, `dataframe`); `orientation` (optional: `split`, `values`, `record`, `index`, or `table`).
Responses: 200 OK returns a `ScoreDataResponse` with `formatType`, `orientation`, and `predictions` (an array of arrays holding the model's output values) — the returned predictions are read-only output, not a record of a state change. 202 Accepted indicates scoring is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the operation.
Other error codes: `NotFound` — version not found; `UnknownError`; `BadInput` — user input is invalid.

## Effect — non-mutating POST

This operation scores the inference inputs supplied on the request and returns the scores. It
reports on state the service already holds, and no request member it accepts changes stored
state. Its POST verb, and any long-running-operation lifecycle it uses to deliver that answer,
do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Request body — scoring rows are scalars

### Captured source

This operation's own `mlModel.ScoreDataRequest` — a copy this file owns and no sibling reads —
declares `inputs` as an array of arrays. The spec gives the leaf `type: object`, while its own
description says the scoring arrays "can include strings, numbers, integers and booleans". The
leaf is therefore declared a bounded dynamic scalar, so the request derives as
`array<array<dynamic_scalar>>`: plain arrays of feature values such as `[[1,2,3],[4,5,6]]`. The
captured description is retained unchanged.

### Boundary

A request dynamic scalar is only a JSON string, a finite number, a Boolean, or null. It is never
an object, an array, a binary value, a nonfinite number, a feature-name inference, or a response
descriptor, and it is admitted only as a bounded array leaf and never as a root. `formatType`,
`orientation`, the response members, the lifecycle and the endpoint prerequisites are as
captured. The response-only `dynamic_scalar_record` is a different construct. A model that
carries no serving endpoint answers `404 EndpointOrResourceNotFound`.

## Live verification

Called on 2026-12-13 in a scratch Fabric workspace, with a user token, against a scikit-learn linear regression with two numeric inputs, logged with MLflow and scored through the model's default endpoint version:

- The call answered `200` at once, with `formatType` `dataframe`, `orientation` `values` and `predictions` holding one row per input row, each row an array holding one number.
- The spec gives each prediction value the type `object` (`definitions["mlModel.ScoreDataResponse"].properties.predictions.items.items`), so no prediction could be read through the contract. The spec copy and the contract now give it the type `number`; the rest of the response is as captured.
- The spec's own description says predictions can include strings, numbers, integers and booleans. Spotultra MCP's response grammar has no type for any scalar (the request-only `dynamic_scalar` that `inputs` uses), so a model that predicts text or boolean labels is not covered.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
