---
plane: Fabric
spotultra_id: "915"
operation_id: Items_PreflightSqlEndpointMetadataSyncUpgrade
capability: sql/sql-endpoint/preflight-sql-endpoint-metadata-sync-upgrade
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/preflightMetadataSyncUpgrade
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

## 1. Planning an upgrade

An engineer runs fabric/915 on an endpoint, sees 48 of 50 tables eligible and two blockers, applies the `correctiveAction` for each, runs fabric/915 again with no blockers, and then upgrades with fabric/916.

## 2. Busy endpoint

fabric/915 returns `LockConflict` because another operation holds a lock on the endpoint. The engineer waits for that operation to finish and retries.
