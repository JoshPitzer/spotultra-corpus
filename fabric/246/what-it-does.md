---
plane: Fabric
spotultra_id: "246"
operation_id: Items_GetEnvironment
capability: spark/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 246 — Items_GetEnvironment

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current item-level properties of one specific environment, identified by its workspace ID and environment ID. It is a targeted read: rather than enumerating every environment in a workspace, it fetches the details of a single, already-known environment, including its display metadata and its most recent publish state.

## What it returns or changes

The response is an `Environment` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. Its `properties.publishDetails` block reports the environment's publish `state` (`Waiting`, `Running`, `Cancelling`, `Cancelled`, `Failed`, or `Success`), the `targetVersion` being published, `startTime` and `endTime`, and per-component publish status for `sparkLibraries` and `sparkSettings`. This is a read operation: it does not change any tenant state.

## Who can call it and at what scope

The read is scoped to the single named environment, not to the workspace or tenant as a whole. The caller must have *read* permissions for that environment. The required delegated scopes are Environment.Read.All, Item.Read.All, Environment.ReadWrite.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error code `UnknownError` can be returned. No other rate limits, preview/beta flags, or plan restrictions are stated.
