---
plane: Fabric
spotultra_id: "254"
operation_id: Items_CancelPublishEnvironment
capability: spark/environment/cancel-publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 254 — Items_CancelPublishEnvironment

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation cancels an environment publish operation that is currently in progress for one specific environment. It stops the ongoing publish from continuing, rather than starting or checking a publish itself. It takes only the workspace ID and environment ID as path parameters; no request body is needed.

## What it returns or changes

The response is `200 OK` with an `EnvironmentProperties` object reflecting the cancellation: its `publishDetails.state` moves to `Cancelled`, along with the `targetVersion`, `startTime`, `endTime` of the cancelled attempt, and per-component publish status (`sparkLibraries`, `sparkSettings`) also showing `Cancelled`. This operation changes tenant state: it halts a running publish process for the named environment, so the environment's staged changes are not applied.

## Who can call it and at what scope

The effect is scoped to the single named environment, not to the workspace or tenant. The caller needs write permission for the environment item. The required delegated scopes are Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error code `InvalidEnvironmentCancel` is returned when the environment is in a state that doesn't support cancellation (`EnvironmentUpsupportedStateForCancel`). No other rate limits, preview/beta flags, or plan restrictions are stated.
