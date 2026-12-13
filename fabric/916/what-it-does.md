---
plane: Fabric
spotultra_id: "916"
operation_id: Items_UpgradeSqlEndpointMetadataSync
capability: sql/sql-endpoint/upgrade-sql-endpoint-metadata-sync
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

## Operation

POST `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Migrates a SQL analytics endpoint's tables from the V1 regular-table metadata sync architecture to the V2 external-table architecture. Calling it again retries only the tables that have not reached V2.

## What it returns or changes

Returns 200 with `syncArchitectureVersion` (the endpoint's version after the migration), `itemMigrationStatus` (`Succeeded`: no table failed; `PartiallySucceeded`: some tables reached the target and some failed; `Failed`: every table needing conversion failed and the endpoint stays on its previous architecture) and `tableStatuses` (per table: `schema`, `tableName`, `syncArchitectureVersion`, `lastSuccessfulSyncDateTime` and any `error`), or 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. Documented errors are `ItemNotFound` and `LockConflict`. Fabric writes `itemMigrationStatus` in lower case (`succeeded`, where the documentation says `Succeeded`), so compare its value without regard to case.

## Who can call it and at what scope

The change is scoped to one SQL analytics endpoint in one workspace. The caller needs write permission on the endpoint item. Delegated scopes: Item.ReadWrite.All or SQLEndpoint.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Metadata sync migration is in Preview. The status operation can report a migration back towards V1, but no operation in this corpus starts one. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
