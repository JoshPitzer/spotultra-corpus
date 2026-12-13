---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## Operation

PATCH `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes which model version is assigned as an ML Model's single default serving endpoint, and/or how that default assignment behaves. It reassigns the `defaultVersionName` — the version that answers scoring requests sent to the model's default endpoint without a version specified — and can set `defaultVersionAssignmentBehavior` to `StaticallyConfigured` (a specific version is pinned as the default) or `NotConfigured` (no default version is set). This operation acts on the model's one default endpoint as a whole; it does not create, delete, or manage the set of individually named endpoint versions themselves.

## What it returns or changes

This is a write operation: it changes the stored `defaultVersionName` and/or `defaultVersionAssignmentBehavior` on the ML Model's endpoint configuration, which determines which version answers default scoring traffic. It does not activate or deactivate any version: a version made the default keeps the activation state it had, and activating it is a separate request (fabric/486). The response is the updated `MLModelEndpoint` object, including the `defaultVersionInfo` of the newly assigned version — its current activation `status` (for example `Deactivated`, or `Activating` when an activation of that version is already under way), `inputSignature`/`outputSignature`, `scaleRule`, and `failureDetails` if that version's activation failed.

## Who can call it and at what scope

The effect is scoped to the single ML Model identified by `modelId` within the given workspace. The caller must have write permission on that MLModel. The required delegated scopes are `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Both user and service principal/managed identity callers are supported for this operation.

## Limitations

A `NotFound` error is returned if the named version does not exist. A `Conflict` error is returned if another operation on the endpoint is already in progress. A `BadInput` error is returned for invalid input. Rate-limited responses (429) include a `Retry-After` header. None stated beyond these.
