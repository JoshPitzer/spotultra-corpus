---
plane: Fabric
spotultra_id: "487"
operation_id: Endpoint_DeactivateMLModelEndpointVersion
capability: ml/endpoint-versions/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

## Operation

POST `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deactivates the endpoint for one specific, named version of a machine learning model, turning it off so it can no longer serve scoring requests. This targets only the version named in the path; no other version of the model is affected. Because tearing down the underlying serving compute can take time, deactivation is a long-running operation: the call may complete immediately or return a status that must be polled until deactivation finishes.

The request needs only the `workspaceId`, `modelId`, and `name` path parameters — no request body.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no body, meaning the deactivation completed successfully. When deactivation runs asynchronously, the response is `202 Accepted` with `Location` and `x-ms-operation-id` headers to track progress and a `Retry-After` header. The tenant-state change is that the named version's endpoint status moves out of `Active` (passing through `Deactivating`) toward `Deactivated`; no other version of the model is touched.

## Who can call it and at what scope

The action is scoped to the single named version of the single model identified in the path, within the given workspace — no other version is affected. The caller must have write permission on the MLModel. Required delegated scope: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports the long-running-operation pattern; a `202 Accepted` response must be polled via `Location`/`x-ms-operation-id` to confirm final success. A `429` response includes a `Retry-After` header. Common error `Conflict` is returned if the version is already deactivating; `NotFound` if the named version doesn't exist; `BadInput` for invalid input.
