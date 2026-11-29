---
plane: Fabric
spotultra_id: "808"
operation_id: SQLPools_UpdateSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

## Operation

PATCH `/v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the custom SQL pools configuration of a workspace's warehouses: turns custom SQL pools on or off and defines the pools.

The body takes optional `customSQLPoolsEnabled` and `customSQLPools`. The pool list replaces the current one: any pool not named in the request is deleted, so include every pool to keep.

## What it returns or changes

Changes the workspace configuration and returns 200 with no body. Setting `customSQLPoolsEnabled` to false switches the configuration off but keeps it; setting it back to true restores it. Each pool has `name`, `isDefault` (only one pool can be the default), `maxResourcePercentage` (1 to 100, and the total across pools must not exceed 100), `optimizeForReads` (enhanced caching for read-heavy work, true by default) and a `classifier` with a `type` (`Application Name`, `Application Name Regex` or `Statement Type`) and a list of `value` strings, applied to the pool.

## Who can call it and at what scope

Scoped to one workspace. The caller must have the *admin* workspace role. Delegated scope: Workspace.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

None stated beyond the error code `UnknownError` and the standard 429 response with a `Retry-After` header. This is the released version of the SQL pools update; unlike the earlier beta, it needs no `beta` parameter, and its classifier types include `Statement Type` as well as the two application-name types.
