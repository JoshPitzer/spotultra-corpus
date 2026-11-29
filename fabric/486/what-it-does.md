---
plane: Fabric
spotultra_id: "486"
operation_id: Endpoint_ActivateMLModelEndpointVersion
capability: ml/endpoint-versions/activate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

## Operation

POST `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Activates the endpoint for one specific, named version of a machine learning model, turning it on so it can begin serving scoring requests. This targets exactly the version named in the path — no other version of the model is affected. Because bringing up the underlying serving compute can take time, activation is a long-running operation: the call may complete immediately or return a status that must be polled until activation finishes.

The request needs only the `workspaceId`, `modelId`, and `name` path parameters — no request body. There is no way to pass configuration through this call; a version's scaling behavior is set separately.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no body, meaning the activation completed successfully. When activation runs asynchronously, the response is `202 Accepted` with `Location` and `x-ms-operation-id` headers to track progress and a `Retry-After` header. The tenant-state change is that the named version's endpoint status moves toward `Active` (passing through `Activating`); a version that cannot be activated — for example, one whose model type isn't supported — moves to `Failed` with details recorded on the version itself rather than in this call's own response body.

## Who can call it and at what scope

The action is scoped to the single named version of the single model identified in the path, within the given workspace — no other version of the model is touched. The caller must have write permission on the MLModel. Required delegated scope: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports the long-running-operation pattern; a `202 Accepted` response must be polled via `Location`/`x-ms-operation-id` to confirm final success. A `429` response includes a `Retry-After` header. Common error `Conflict` is returned if the version is already activating; `NotFound` if the named version doesn't exist; `BadInput` for invalid input.
