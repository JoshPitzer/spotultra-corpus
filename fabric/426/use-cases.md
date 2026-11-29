---
plane: Fabric
spotultra_id: "426"
operation_id: Tables_LoadTable
capability: lakehouse/tables/load
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 426 — Tables_LoadTable

## 1. Refreshing a table with a new daily extract

A reporting table needs to reflect the latest daily extract from a source system. Each day, once the extract file lands in the lakehouse's Files area, an automated job starts a load into the table with `mode` set to overwrite, replacing yesterday's data entirely. This operation is the right call because it directly targets an existing table by name and supports overwriting.

## 2. Appending incremental records to a growing table

A team collects incremental data drops throughout the day and wants each new file appended to a table rather than replacing it. They call this operation with `mode` set to append each time a new file lands, so the table accumulates records over time. This operation fits because it supports append mode, adding new data without disturbing what's already loaded.

## 3. Bulk-loading a folder of historical files into a table

A team needs to backfill a table with a large folder of historical data files, including files nested in subfolders. They call this operation with `pathType` set to folder and `recursive` set to true, pointing at the table by name. This operation is appropriate because it starts the load as a trackable long-running operation and supports recursive folder loads into an existing table.
