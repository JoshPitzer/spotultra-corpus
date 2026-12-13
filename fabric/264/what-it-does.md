---
plane: Fabric
spotultra_id: "264"
operation_id: Items_PublishEnvironment
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 264 — Items_PublishEnvironment

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation triggers a publish of one specific environment's staged, pending changes (its staged Spark libraries and Spark settings) so they become the environment's live configuration. It is the release (GA) version of the publish operation, called by setting the required `beta` query parameter to `false`. The publish runs as a long-running operation: it can complete synchronously or continue in the background, in which case the caller polls the returned operation location until it finishes. That operation has no result to fetch: once it reports `Succeeded`, the published state is read from the environment itself (fabric/246, `properties.publishDetails`).

This is documented as a release version of a formerly-beta API contract, and that prior beta contract is due to be deprecated on March 31, 2027; the note explicitly requires callers to pass `beta=false` when using this release contract.

## What it returns or changes

On synchronous completion, the response is `200 OK` with an `EnvironmentProperties` object containing `publishDetails`: the publish `state` (`Waiting`, `Running`, `Cancelling`, `Cancelled`, `Failed`, or `Success`), `targetVersion`, `startTime`, `endTime`, and per-component publish status for `sparkLibraries` and `sparkSettings`. When the publish runs asynchronously, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header; the documentation notes this 202 response returns the GA contract "when `beta=false`," which becomes the default behavior after March 31, 2027. This operation changes tenant state: it applies the environment's staged definition changes to its live configuration.

## Who can call it and at what scope

The effect is scoped to the single named environment, not to the workspace or tenant. The caller needs write permission for the environment item. The required delegated scopes are Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The `beta` query parameter is required and must be set to `false` to use this release contract. A 429 response includes a `Retry-After` header. The common error code `InvalidEnvironmentPublish` is returned when another publish is already in progress for the environment (`EnvironmentAnotherOngoingPublishProcess`).
