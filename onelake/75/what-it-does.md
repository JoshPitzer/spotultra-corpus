---
plane: OneLake
spotultra_id: "75"
operation_id: OneLakeIceberg_TableExists
capability: onelake/table-iceberg/check-table
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 75 — OneLakeIceberg_TableExists

## Operation

HEAD `/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Checks whether a table exists in a schema of a Fabric data item through the Iceberg REST Catalog endpoint, without returning its metadata.

## What it returns or changes

`204 No Content` when the table exists and `404 Not Found` when it does not. The response has no body, including on errors. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one table in one schema of the data item identified by `prefix`. The identity needs permission to read the target tables. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- Namespaces are one level deep and map to the item's schemas. An item without schemas exposes one fixed schema, `dbo`.
- Only the HTTP status is returned; for the table's metadata use onelake/67.
