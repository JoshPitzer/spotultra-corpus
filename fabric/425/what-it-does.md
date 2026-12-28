---
plane: Fabric
spotultra_id: "425"
operation_id: Tables_ListTables
capability: lakehouse/tables/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 425 — Tables_ListTables

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the list of tables that exist in a specified lakehouse without schemas; a lakehouse with schemas refuses it: use OneLake 62 and OneLake 64 there. Each entry describes one table — its name, its type (Managed or External), where it's physically located in OneLake, and the storage format it's stored in (such as Delta). This is a pure read: it inspects and returns metadata about existing tables and loads or changes no table data itself.

Because a lakehouse can hold many tables, the response is paginated: the `maxResults` query parameter caps how many tables come back per page (1 to 100), and a `continuationToken` (with a corresponding `continuationUri`) is returned when more tables remain, so the caller can fetch the next page.

## What it returns or changes

Returns a `Tables` object containing a `data` array of `Table` entries, each with `type` (`Managed` or `External`), `name`, `location` (the table's OneLake path), and `format` (the table's storage format, such as `Delta`). When more results are available, the response also includes `continuationToken` and `continuationUri` for retrieving the next page. No tenant state changes — this is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single lakehouse identified by `workspaceId` and `lakehouseId`, not tenant-wide. The caller needs the Lakehouse.Read.All or Lakehouse.ReadWrite.All delegated scope. Supported identities: user, service principal, and managed identity are all supported.

## Limitations

Not supported for a lakehouse with schemas enabled, which answers 400 `UnsupportedOperationForSchemasEnabledLakehouse`; use OneLake 62 and OneLake 64 there. Preview release, not recommended for production use. Supports pagination via `maxResults`, `continuationToken`, and `continuationUri`; a single response may not include every table in the lakehouse if the result set is large. A `429` response includes a `Retry-After` header. Documented error code: `UnknownError`.
