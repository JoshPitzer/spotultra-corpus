---
plane: OneLake
spotultra_id: "78"
operation_id: OneLakeIceberg_DropTable
capability: onelake/table-iceberg/drop-table
method: DELETE
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: what-it-does
---

# OneLake 78 — OneLakeIceberg_DropTable

## Operation

DELETE `/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Drops a table from the Iceberg catalog of a Fabric data item and deletes the table's directory in OneLake, including its data and metadata files.

## What it returns or changes

Removes the table and deletes its OneLake directory with everything in it. A successful call returns `204 No Content`; a missing table gives `404` with `NoSuchTableException`.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one table of the data item identified by `prefix`. The identity needs write access to the target data item and its OneLake location: a workspace or item role that allows writes, or ReadWrite through a OneLake data access role. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- This deletes data, not only catalog metadata. Don't use it to remove just the virtual Iceberg metadata of a Delta table: it would delete that table's directory.
- The OneLake Iceberg documentation does not say whether a dropped table can be recovered.
