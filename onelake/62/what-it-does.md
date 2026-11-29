---
plane: OneLake
spotultra_id: "62"
operation_id: OneLakeDelta_ListSchemas
capability: onelake/table-delta/list-schemas
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 62 — OneLakeDelta_ListSchemas

## Operation

GET `/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns the list of schemas within a Fabric data item.  This operation accepts the workspace ID and data item ID, or their equivalent friendly names when neither contains special characters.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake (onelakecatalog-overview.html) -- execution prerequisite, not identity-affecting.
- If the data item type doesn't support schemas, a fixed default schema named `dbo` is returned (delta-table-apis-overview.html).
- Read-only metadata surface: 'Only the operations listed in Delta table API operations are supported today. Operations that handle metadata write operations aren't yet supported by the OneLake table Delta API endpoint.' (informational; this GET operation is itself read-only and is unaffected.)
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.
- The answer carries `next_page_token`. Microsoft documents no request parameter to send it back, so the contract has none; a listing whose `next_page_token` is not null may not hold every schema.
