---
plane: Fabric
spotultra_id: "480"
operation_id: Endpoint_GetMLModelEndpoint
capability: ml/model-endpoint/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 480 — Endpoint_GetMLModelEndpoint

## Operation

GET `/v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the configuration and current status of a Fabric ML Model's single default serving endpoint — the one endpoint used when scoring requests are sent to the model without naming a specific version. The response describes the `defaultVersionAssignmentBehavior` (whether a default version is statically configured or not configured at all), the `defaultVersionName` identifying which model version is currently assigned as the default, and detailed `defaultVersionInfo` about that version's serving state: its activation status (Deactivated, Activating, Deactivating, Active, or Failed), its input and output data signatures, and its scaling rule. This describes the model's one default endpoint, not the full set of individually named, separately versioned endpoints a model can have.

## What it returns or changes

The response is an `MLModelEndpoint` object with `defaultVersionAssignmentBehavior`, `defaultVersionName`, and `defaultVersionInfo`. The nested `defaultVersionInfo` includes the version's `status`, `inputSignature` and `outputSignature` (arrays describing expected fields, types, and whether each is required), `scaleRule` (`AlwaysOn` or `AllowScaleToZero`), and `failureDetails` when the version failed to activate. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

The read is scoped to the single ML Model identified by `modelId` within the given workspace. The caller must have read permission on that MLModel. The required delegated scopes are `MLModel.Read.All`, `MLModel.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Both user and service principal/managed identity callers are supported for this operation.

## Limitations

A `NotFound` error is returned if the endpoint metadata could not be retrieved. An `UnknownError` covers unspecified failures. Rate-limited responses (429) include a `Retry-After` header. None stated beyond these.
