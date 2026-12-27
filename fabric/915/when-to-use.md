---
plane: Fabric
spotultra_id: "915"
operation_id: Items_PreflightSqlEndpointMetadataSyncUpgrade
capability: sql/sql-endpoint/preflight-sql-endpoint-metadata-sync-upgrade
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/preflightMetadataSyncUpgrade
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 915 — Items_PreflightSqlEndpointMetadataSyncUpgrade

## Use this when

- I want to know whether a SQL analytics endpoint can be upgraded to the V2 metadata sync architecture before I try.
- I want the list of tables that would block the upgrade and what to do about each.
- I want to compare how many tables are eligible against how many there are.
