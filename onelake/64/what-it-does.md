---
plane: OneLake
spotultra_id: "64"
operation_id: OneLakeDelta_ListTables
capability: onelake/table-delta/list-tables
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 64 — OneLakeDelta_ListTables

## Operation

GET `/delta/{workspace}/{item}/api/2.1/unity-catalog/tables` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns the list of tables found within a given schema.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake -- execution prerequisite.
- Read-only metadata surface (informational; unaffected, this is already a GET).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.
- If the data item type doesn't support schemas, its tables are in a fixed default schema named `dbo` (delta-table-apis-overview.html).
- The answer carries `next_page_token`. Microsoft documents no request parameter to send it back, so the contract has none; a listing whose `next_page_token` is not null may not hold every table of the schema.
