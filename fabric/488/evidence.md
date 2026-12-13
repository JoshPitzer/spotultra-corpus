---
plane: Fabric
spotultra_id: "488"
operation_id: Endpoint_ScoreMLModelEndpointVersion
capability: ml/endpoint-versions/score
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

## Spec source

`tools/sources/authoring/ml/actions/endpoint-versions.json` — the operation located by `"x-spotultra-spotultra-id": "488"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/endpoint-versions.json` (spec record)

"Scores input data for the specific version of the endpoint and returns results." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].summary`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].description`)
Permissions: "The caller must have write permission on the MLModel." (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].description`)
Required Delegated Scopes: "MLModel.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].description`)
Response (`ScoreDataResponse`, on `200 OK`): `formatType`, `orientation`, and `predictions` — an array of predicted values shaped like the input. A `202 Accepted` ("Request accepted, scoring in progress" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers is returned when scoring runs asynchronously.
Error codes: `NotFound` — "Version not found" (`paths["/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score"]["post"].responses.default.description`); `UnknownError`. A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/endpoint/score-ml-model-endpoint-version

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score`. Path parameters: `workspaceId`, `modelId`, `name`.
Request body (`ScoreDataRequest`): `inputs` (required, an array of Pandas-style dataset arrays of strings, numbers, integers, and booleans), plus optional `formatType` (only `dataframe` is defined) and `orientation` (`split`, `values`, `record`, `index`, or `table`).
The documented sample sends an `inputs` array of rows and receives a `predictions` array with one entry per input row; nothing in the description, request, or response indicates that scoring reads or writes any stored, queryable resource — the operation computes and returns predictions from the input supplied in the request. The required delegated scope, `MLModel.ReadWrite.All` or `Item.ReadWrite.All`, has no `Read.All` alternative (unlike the list and get operations for endpoint versions), but no property of the model, the version, or any other tenant resource is described anywhere on this page as being changed by a scoring call — the version's own `status`, `scaleRule`, and signatures are unaffected.

## Effect — non-mutating POST

This operation scores the inference inputs supplied on the request against a named endpoint
version and returns the scores. It reports on state the service already holds, and no request
member it accepts changes stored state. Its POST verb, and any long-running-operation lifecycle
it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Request body — scoring rows are scalars

### Captured source

This operation's own `mlModel.ScoreDataRequest` — a copy this file owns and no sibling reads —
is declared like that of its endpoint-level twin fabric/479: `inputs` is an array of arrays whose
leaf the spec gives as `type: object`, against a description that says the scoring arrays "can
include strings, numbers, integers and booleans". The leaf is therefore declared a bounded
dynamic scalar, so the request derives as `array<array<dynamic_scalar>>`. The captured
description is retained unchanged.

### Boundary

A request dynamic scalar is only a JSON string, a finite number, a Boolean, or null. It is never
an object, an array, a binary value, a nonfinite number, a feature-name inference, or a response
descriptor, and it is admitted only as a bounded array leaf and never as a root. `formatType`,
`orientation`, the response members, the lifecycle and the endpoint prerequisites are as
captured. The response-only `dynamic_scalar_record` is a different construct. `path:name` must
name an already-registered endpoint version.

## Live verification

Called on 2026-12-13 in a scratch Fabric workspace, with a user token, against a scikit-learn linear regression with two numeric inputs, logged with MLflow and scored through version `1` of the model's endpoint:

- The call answered `200` at once, with `formatType` `dataframe`, `orientation` `values` and `predictions` holding one row per input row, each row an array holding one number.
- The spec gives each prediction value the type `object` (`definitions["mlModel.ScoreDataResponse"].properties.predictions.items.items`), so no prediction could be read through the contract. The spec copy and the contract now give it the type `number`; the rest of the response is as captured.
- The spec's own description says predictions can include strings, numbers, integers and booleans. Spotultra MCP's response grammar has no type for any scalar (the request-only `dynamic_scalar` that `inputs` uses), so a model that predicts text or boolean labels is not covered.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
