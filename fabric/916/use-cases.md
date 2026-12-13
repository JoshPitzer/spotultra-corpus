---
plane: Fabric
spotultra_id: "916"
operation_id: Items_UpgradeSqlEndpointMetadataSync
capability: sql/sql-endpoint/upgrade-sql-endpoint-metadata-sync
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

## 1. Upgrading after a clean preflight

fabric/915 reports no blockers, so the engineer runs fabric/916, follows the 202 with fabric/91, and reads the result with fabric/92: `itemMigrationStatus` `Succeeded`.

## 2. Retrying failed tables

The first run ends `PartiallySucceeded`. The engineer fixes the tables listed with an `error` and calls fabric/916 again; only the remaining V1 tables are attempted.
