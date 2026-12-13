---
plane: Fabric
spotultra_id: "883"
operation_id: Items_GetSqlEndpointMetadataSyncMigrationStatus
capability: sql/sql-endpoint/get-sql-endpoint-metadata-sync-migration-status
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/metadataSyncMigrationStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

## Use this when

- I want to know whether a SQL analytics endpoint is on the V1 or V2 metadata sync architecture.
- I started a metadata sync upgrade and want to know whether it is still running.
- I want to see which tables failed in the last migration attempt and why.
