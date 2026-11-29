---
plane: OneLake
spotultra_id: "68"
operation_id: OneLakeIceberg_ListTables
capability: onelake/table-iceberg/list-tables
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 68 — OneLakeIceberg_ListTables

## Operation

GET `/iceberg/v1/{prefix}/namespaces/{namespace}/tables` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns the list of tables found within a given Iceberg namespace.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- If the data item type doesn't support schemas, tables are listed under the fixed default `dbo` namespace (iceberg-table-apis-overview.html).
- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.
