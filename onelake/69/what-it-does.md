---
plane: OneLake
spotultra_id: "69"
operation_id: OneLakeIceberg_GetNamespace
capability: onelake/table-iceberg/get-namespace
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 69 — OneLakeIceberg_GetNamespace

## Operation

GET `/iceberg/v1/{prefix}/namespaces/{namespace}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns information about an Iceberg namespace (schema) within a data item, if the namespace is found.  If the data item doesn't support schemas, a fixed schema named dbo is returned.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- If the data item type doesn't support schemas, a fixed default namespace named `dbo` is returned/supported here in place of a real schema (iceberg-table-apis-overview.html: 'If the data item doesn't support schemas, a fixed schema named dbo is supported here.').
- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.
- Creating or dropping a namespace (a schema) is not available through this endpoint. The Iceberg REST Catalog standard defines those routes and OneLake's Get configuration answer advertises them, but Microsoft's Iceberg table API overview (fabric-docs commit `ac13761e`, 2026-12-11) supports only the operations it lists and states that any other operation is unsupported; namespace create and drop are not listed. Create or remove a schema through Fabric instead.
