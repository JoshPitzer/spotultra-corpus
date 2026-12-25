---
plane: Fabric
spotultra_id: "915"
operation_id: Items_PreflightSqlEndpointMetadataSyncUpgrade
capability: sql/sql-endpoint/preflight-sql-endpoint-metadata-sync-upgrade
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/preflightMetadataSyncUpgrade
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

## Commonly confused with

### Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

fabric/916 performs the migration; this operation only assesses it and converts nothing.

Choose Fabric 916 when: you are ready to upgrade.

### Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

fabric/883 reports the current architecture version and the last completed attempt; this operation reports readiness for a new one.

Choose Fabric 883 when: you want status and past failures, not blockers.
