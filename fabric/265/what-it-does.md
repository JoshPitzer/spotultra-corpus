---
plane: Fabric
spotultra_id: "265"
operation_id: Items_Publish_Environment_(beta)
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 265 — Items_Publish_Environment_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation triggers a publish of one specific environment's staged, pending changes (its staged Spark libraries and Spark settings) so they become the environment's live configuration. It is the beta version of the publish operation, called by setting the required `beta` query parameter to `true`. For backward compatibility, a legacy `preview` query parameter is also still accepted and behaves the same as `beta`. Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/264 (`Items_PublishEnvironment`) instead.

This beta contract is part of a Beta release provided for evaluation and development purposes only, is not recommended for production use, and is scheduled to be deprecated on March 31, 2027, at which point it is replaced by a stable Release version with breaking, non-backward-compatible changes — notably, the Release version follows the long-running-operation pattern and may return `202 Accepted`, while this beta contract does not.

## What it returns or changes

The response is `200 OK` with an `EnvironmentProperties` object containing `publishDetails`: the publish `state` (`Waiting`, `Running`, `Cancelling`, `Cancelled`, `Failed`, or `Success`), `targetVersion`, `startTime`, and per-component publish status for `sparkLibraries` and `sparkSettings`. Unlike the Release contract, this beta contract's documented response set has no `202 Accepted` option, but the `200` only confirms that the publish was submitted: the publish goes on running after the answer, which usually says `Running`. Its end is read from the environment get (fabric/246), whose `properties.publishDetails` reports the environment's latest publish; that report belongs to this request while its `targetVersion` is the one this answer gave, and the publish has ended once it says `Success`, `Failed` or `Cancelled`. This operation changes tenant state: it applies the environment's staged definition changes to its live configuration.

## Who can call it and at what scope

The effect is scoped to the single named environment, not to the workspace or tenant. The caller needs write permission for the environment item. The required delegated scopes are Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release, provided for evaluation and development purposes only and not recommended for production use; it will be deprecated on March 31, 2027, after which the `beta` query parameter's default value changes to `false`. The `beta` query parameter is required and must be set to `true` to use this beta contract (the older `preview` parameter name is still accepted as an alias). A 429 response includes a `Retry-After` header. The common error code `InvalidEnvironmentPublish` is returned when another publish is already in progress for the environment (`EnvironmentAnotherOngoingPublishProcess`).

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/264 (`Items_PublishEnvironment`) instead.
