---
plane: Fabric
spotultra_id: "792"
operation_id: SQLPools_GetSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 792 — SQLPools_GetSQLPoolsConfiguration

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the custom SQL pools configuration of a workspace's warehouses: whether custom SQL pools are enabled and how each pool is defined.

## What it returns or changes

A read. The 200 response has `customSQLPoolsEnabled` and `customSQLPools`. When `customSQLPoolsEnabled` is false the configuration is switched off but kept, and switching it back on restores it. Each pool has `name`, `isDefault` (only one pool can be the default), `maxResourcePercentage` (1 to 100, and the total across pools must not exceed 100), `optimizeForReads` (enhanced caching for read-heavy work, true by default) and a `classifier` with a `type` (`Application Name`, `Application Name Regex` or `Statement Type`) and a list of `value` strings, applied to the pool.

## Who can call it and at what scope

Scoped to one workspace. The caller must have the *admin* workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

None stated beyond the error code `UnknownError` and the standard 429 response with a `Retry-After` header. This is the released version of the SQL pools read; unlike the earlier beta, it needs no `beta` parameter.
