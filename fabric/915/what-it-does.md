---
plane: Fabric
spotultra_id: "915"
operation_id: Items_PreflightSqlEndpointMetadataSyncUpgrade
capability: sql/sql-endpoint/preflight-sql-endpoint-metadata-sync-upgrade
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/preflightMetadataSyncUpgrade
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

## Operation

POST `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/preflightMetadataSyncUpgrade` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Runs a readiness check on a SQL analytics endpoint for the metadata sync upgrade from the V1 regular-table architecture to the V2 external-table architecture. No table is converted; it reports what would block the upgrade and how many tables are eligible.

## What it returns or changes

Returns 200 with `evaluatedTableCount`, `eligibleTableCount` and `blockers` (each with `schema`, `tableName` and the `correctiveAction` that would unblock it), or 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. Documented errors are `ItemNotFound` and `LockConflict` (the endpoint is busy with another operation that holds a lock).

## Who can call it and at what scope

The call is scoped to one SQL analytics endpoint in one workspace. The caller needs write permission on the endpoint item. Delegated scopes: Item.ReadWrite.All or SQLEndpoint.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Metadata sync migration is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
