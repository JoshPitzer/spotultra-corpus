---
plane: Fabric
spotultra_id: "883"
operation_id: Items_GetSqlEndpointMetadataSyncMigrationStatus
capability: sql/sql-endpoint/get-sql-endpoint-metadata-sync-migration-status
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/metadataSyncMigrationStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

## 1. Checking before upgrading

An engineer reads fabric/883 for each endpoint listed with fabric/628 and picks those still on `V1` to assess with fabric/915.

## 2. Following an upgrade

After starting fabric/916, the engineer reads fabric/883; `itemMigrationDirection` is `MigratingToV2` until it finishes, then `syncArchitectureVersion` shows `V2`.

## 3. Reviewing failures

The last attempt ended `PartiallySucceeded`. The engineer reads `tableFailures` from fabric/883, fixes the listed tables, and runs fabric/916 again, which retries only those tables.
