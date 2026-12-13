---
plane: Fabric
spotultra_id: "916"
operation_id: Items_UpgradeSqlEndpointMetadataSync
capability: sql/sql-endpoint/upgrade-sql-endpoint-metadata-sync
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

## Use this when

- I want to move a SQL analytics endpoint to the V2 external-table metadata sync architecture.
- A previous upgrade partly succeeded and I want to retry the tables that failed.
- I have cleared the blockers that the preflight check reported and am ready to upgrade.
