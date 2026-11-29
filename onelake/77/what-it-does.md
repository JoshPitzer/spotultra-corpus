---
plane: OneLake
spotultra_id: "77"
operation_id: OneLakeIceberg_CommitTable
capability: onelake/table-iceberg/commit-table-updates
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: what-it-does
---

# OneLake 77 — OneLakeIceberg_CommitTable

## Operation

POST `/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Commits metadata updates to an existing native Iceberg table: a list of requirements the current table state must meet, and a list of updates to apply if it does.

## What it returns or changes

Writes a new version of the table's Iceberg metadata. A `200 OK` response returns the updated metadata and its new `metadata-location`. If a requirement fails, OneLake returns `409` and changes nothing; an unknown requirement or update gives `400`; a missing table gives `404` with `NoSuchTableException`.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one table of the data item identified by `prefix`. The identity needs write access to the target data item and its OneLake location: a workspace or item role that allows writes, or ReadWrite through a OneLake data access role. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- Works only on native Iceberg tables. It can't commit to table shortcuts or to the virtual Iceberg metadata OneLake generates for Delta tables; change a Delta table with a Delta writer instead.
- The body carries metadata changes, not rows. Data files are written to OneLake separately, so an Iceberg client that handles both the file writes and the commit is the practical way to use it.
- Requirements give optimistic concurrency: a commit based on an outdated table state fails rather than overwriting newer changes.
