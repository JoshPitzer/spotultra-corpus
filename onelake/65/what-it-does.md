---
plane: OneLake
spotultra_id: "65"
operation_id: OneLakeDelta_SchemaExists
capability: onelake/table-delta/schema-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 65 — OneLakeDelta_SchemaExists

## Operation

HEAD `/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Checks for the existence of a schema within a data item and returns success if the schema is found.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Delta overview's own 'Other query string parameters required if your schema name or table name contains dots' note explicitly names THIS route as its example: 'when the schema name includes dots, include the catalog_name as a query parameter in the API call to check whether the schema exists.' -- a conditional, variable-value-driven requirement, not a fixed discriminator; not counted as a required_query_member since it applies only when the schema name contains dots.
- No worked request/response example exists for this route: exact success/failure status codes and response headers are unconfirmed -- carried forward as a proof gap (finding items 9-10).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.
