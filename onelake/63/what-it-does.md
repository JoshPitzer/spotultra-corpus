---
plane: OneLake
spotultra_id: "63"
operation_id: OneLakeDelta_GetTable
capability: onelake/table-delta/get-table
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 63 — OneLakeDelta_GetTable

## Operation

GET `/delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns metadata details for a table within a schema, if the table is found.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Fully-qualified vs simple table-name ambiguity (see support_basis): the only worked example uses '<catalog>.<schema>.<table>' (here 'testlh.Lakehouse.dbo.product_table'), not a bare '<table>'. Unresolved whether the bare form is independently accepted for tables without dots in the name.
- 'Other query string parameters required if your schema name or table name contains dots (.)': delta-table-apis-overview.html -- 'If your schema or table name contains dots (.) and is included in the URL, you must also provide other query parameters. For example, when the schema name includes dots, include the catalog_name as a query parameter...' This is a conditional, variable-value-driven requirement (not a fixed discriminator) and is not counted as a required_query_member since it does not apply universally to this route; recorded here as a restriction/nuance per survey instruction not to normalize it away.
- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake -- execution prerequisite.
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.
