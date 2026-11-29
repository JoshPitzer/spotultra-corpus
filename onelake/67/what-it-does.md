---
plane: OneLake
spotultra_id: "67"
operation_id: OneLakeIceberg_GetTable
capability: onelake/table-iceberg/get-table
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 67 — OneLakeIceberg_GetTable

## Operation

GET `/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns metadata details for an Iceberg table within a namespace, if the table is found.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.
