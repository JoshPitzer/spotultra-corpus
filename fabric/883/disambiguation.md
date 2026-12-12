---
plane: Fabric
spotultra_id: "883"
operation_id: Items_GetSqlEndpointMetadataSyncMigrationStatus
capability: sql/sql-endpoint/get-sql-endpoint-metadata-sync-migration-status
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/metadataSyncMigrationStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

## Commonly confused with

### Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

fabric/915 assesses whether an endpoint's tables are ready to move to V2; this operation reports the current version and past attempts.

Choose Fabric 915 when: you want blockers and eligible table counts before upgrading.

### Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

fabric/916 runs the migration to V2; this operation only reports its state.

Choose Fabric 916 when: you want to start or retry the upgrade.

### Fabric 633 — Items_RefreshSqlEndpointMetadata

fabric/633 refreshes the endpoint's table metadata (a sync run); this operation reports the sync architecture migration, not a refresh.

Choose Fabric 633 when: you want tables re-synced with their source data.
