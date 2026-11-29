---
plane: OneLake
spotultra_id: "74"
operation_id: OneLakeIceberg_NamespaceExists
capability: onelake/table-iceberg/check-namespace
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 74 — OneLakeIceberg_NamespaceExists

## Operation

HEAD `/iceberg/v1/{prefix}/namespaces/{namespace}` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Checks whether a schema (an Iceberg namespace) exists in a Fabric data item, without returning its details.

## What it returns or changes

`204 No Content` when the schema exists and `404 Not Found` when it does not. The response has no body, including on errors. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one schema in the data item identified by `prefix`. The identity needs permission to read the target tables. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- Namespaces are one level deep and map to the item's schemas. An item without schemas exposes one fixed schema, `dbo`.
- Only the HTTP status is returned; for the schema's properties use onelake/69.
