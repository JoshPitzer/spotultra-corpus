---
plane: Fabric
spotultra_id: "633"
operation_id: Items_RefreshSqlEndpointMetadata
capability: sql/sql-endpoint/refresh-metadata
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 633 — Items_RefreshSqlEndpointMetadata

## 1. Making newly added lakehouse tables queryable over SQL

A data engineer adds new tables to a lakehouse and needs those tables to show up immediately when querying the lakehouse's SQL endpoint, rather than waiting for the next automatic sync. This operation refreshes the endpoint's tables on demand.

## 2. Recovering from a failed table sync

A previous automatic sync left a table in a `Failure` state, as shown in a prior refresh's status. Calling this operation again retries the sync and returns updated per-table status so the team can confirm it now succeeds.

## 3. Forcing a clean rebuild after a schema inconsistency

A table's schema was changed upstream in a way that left the SQL endpoint's metadata out of sync, causing query errors. Calling this operation with `recreateTables=true` drops and recreates all the endpoint's tables from their current source definitions.
