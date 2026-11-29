---
plane: OneLake
spotultra_id: "76"
operation_id: OneLakeIceberg_CreateTable
capability: onelake/table-iceberg/create-table
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: true
document: what-it-does
---

# OneLake 76 — OneLakeIceberg_CreateTable

## Operation

POST `/iceberg/v1/{prefix}/namespaces/{namespace}/tables` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Creates a native Iceberg table in a schema of a Fabric data item, from a table name, an Iceberg schema and optional table properties.

## What it returns or changes

Registers a new, empty table in the catalog. A `200 OK` response returns the new table's metadata and `metadata-location`, the path of its metadata file in OneLake. If a table with that name already exists, OneLake returns `409` with an `AlreadyExistsException` error.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one schema of the data item identified by `prefix`. The identity needs write access to the target data item and its OneLake location: a workspace or item role that allows writes, or ReadWrite through a OneLake data access role. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- Namespaces are one level deep and map to the item's schemas. An item without schemas exposes one fixed schema, `dbo`.
- The table is created without rows. An Iceberg client writes data files directly to OneLake (with its own storage access or with credentials from onelake/79) and then commits them with onelake/77.
- The corpus contract accepts only `name`, `schema` and `properties` in the body.
