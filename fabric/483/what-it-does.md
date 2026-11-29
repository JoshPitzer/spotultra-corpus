---
plane: Fabric
spotultra_id: "483"
operation_id: Endpoint_DeactivateAllMLModelEndpointVersions
capability: ml/endpoint-versions/deactivate-all
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

## Operation

POST `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deactivates the endpoints of every version of one machine learning model in a single call. Rather than targeting one named version, this operation sweeps across the whole model identified by `modelId` and turns off all of its versions' endpoints together, so none of them remain able to serve scoring requests afterward.

The request needs only the `workspaceId` and `modelId` path parameters — there is no request body and no way to select a subset of versions to spare. Because deactivating potentially many versions' underlying compute can take time, this is issued as a long-running operation: the call may finish immediately or return a status that must be polled until the deactivation completes.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no body. When the deactivation runs asynchronously, the response is `202 Accepted` with `Location` and `x-ms-operation-id` headers for tracking the operation's progress and a `Retry-After` header. The tenant-state change is that every version of the named model's endpoint moves out of the `Active` state; a version already deactivated is unaffected, and a version that fails to deactivate would be reflected through the endpoint version's own status rather than in this operation's own response body.

## Who can call it and at what scope

The action is scoped to the single model named by `modelId` within the workspace named by `workspaceId` — not tenant-wide, though its effect spans every version that model has. The caller must have write permission on the MLModel. Required delegated scope: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports the long-running-operation pattern; a `202 Accepted` response must be polled via the `Location`/`x-ms-operation-id` headers to determine final success. A `429` response includes a `Retry-After` header. Common error `Conflict` is returned when another operation is already in progress; `BadInput` is returned for invalid input.
