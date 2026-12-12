---
plane: Fabric
spotultra_id: "916"
operation_id: Items_UpgradeSqlEndpointMetadataSync
capability: sql/sql-endpoint/upgrade-sql-endpoint-metadata-sync
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

## Commonly confused with

### Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

fabric/915 checks readiness and converts nothing; this operation performs the conversion.

Choose Fabric 915 when: you want to know about blockers first.

### Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

fabric/883 reports the current version and the last attempt; this operation runs an attempt.

Choose Fabric 883 when: you only want status.

### Fabric 633 — Items_RefreshSqlEndpointMetadata

fabric/633 refreshes the endpoint's table metadata from its source; this operation changes the architecture that synchronization uses.

Choose Fabric 633 when: tables are out of date and need re-syncing.
