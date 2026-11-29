---
plane: OneLake
spotultra_id: "66"
operation_id: OneLakeDelta_TableExists
capability: onelake/table-delta/table-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 66 — OneLakeDelta_TableExists

## Operation

HEAD `/delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Checks for the existence of a table within a schema and returns success if the table is found.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Same conditional dots-in-name query-parameter nuance as the related authority operation set applies by the overview page's general statement (schema or TABLE name containing dots requires additional query parameters); not counted as a required_query_member since conditional.
- Fully-qualified vs simple table-name ambiguity noted for the related authority operation set (Get table) plausibly extends to this route (no worked example to confirm either way for the HEAD form specifically).
- No worked request/response example exists for this route: exact success/failure status codes and response headers are unconfirmed -- carried forward as a proof gap (finding items 9-10).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.
