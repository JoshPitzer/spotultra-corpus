---
plane: Fabric
spotultra_id: "426"
operation_id: Tables_LoadTable
capability: lakehouse/tables/load
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 426 — Tables_LoadTable

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Starts a load-table operation that loads data from a file or folder in the lakehouse's Files area into an existing table, addressed directly by its table name, in a lakehouse without schemas; a lakehouse with schemas refuses it. The caller supplies the relative path of the data file or folder to load, whether it's a file or a folder, and how to load it (overwrite the table's existing contents or append to them).

Because loading data can take time, this operation is a long-running operation: it starts the load and immediately returns rather than waiting for the load to finish, giving back a status URL to check progress.

This is a preview API: it is provided for evaluation and development purposes only and is not recommended for production use.

## What it returns or changes

On success (202 Accepted), a load-table job begins against the named table; the table's contents change once the job completes (overwritten or appended to, per the `mode` supplied). The response carries no body but includes a `Location` header (the operation status URL), an `x-ms-operation-id` header identifying the operation, and a `Retry-After` header suggesting how long to wait before polling. Notable request options: `mode` (Overwrite or Append) controls whether existing table data is replaced or added to; `recursive` controls whether files nested inside a source folder are also picked up; `formatOptions` names the source file format (Csv or Parquet) and, for Csv, whether it has a header row and what delimiter it uses.

## Who can call it and at what scope

Effects are scoped to the single table within the single lakehouse identified by `workspaceId`, `lakehouseId`, and `tableName` — not tenant-wide. The caller needs write permission to the lakehouse item and the Lakehouse.ReadWrite.All delegated scope. Supported identities: user, service principal, and managed identity are all supported.

## Limitations

Not supported for a lakehouse with schemas enabled, which answers 400 `UnsupportedOperationForSchemasEnabledLakehouse`; use Fabric 424 there. Preview release, not recommended for production use. Long-running operation: the initial response only accepts the request, and the load's outcome is tracked separately via the operation status URL. A `429` response includes a `Retry-After` header. Documented error code: `UnknownError`.
