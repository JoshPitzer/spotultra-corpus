---
plane: OneLake
spotultra_id: "81"
operation_id: OneLakeTable_GetAdditionalMetadata
capability: onelake/table-metadata/get-additional-metadata
method: GET
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 81 — OneLakeTable_GetAdditionalMetadata

## Operation

GET `/common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Reads the descriptions and key-value tags stored for a table and its columns in a Fabric data item. Preview.

## What it returns or changes

A `200 OK` JSON response with the table's `description` and `tags`, and a `columns` array with each column's `columnName`, `description` and `tags`. Any of these can be absent. It returns no rows and no table schema. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal with permission to read the table's metadata. The request is scoped to one table in one schema of one item. Through an internal OneLake table shortcut, the caller needs permission on both the shortcut path and the target table path (for passthrough shortcuts).

## Limitations

- In preview; behaviour can change.
- Workspace and item must be given as GUIDs; schema and table names are URL-encoded path segments.
- Called on an internal OneLake table shortcut, it returns the target table's metadata; there is no separate copy for the shortcut.
- It uses its own route, not the Iceberg or Delta catalog routes. The documentation does not say whether these descriptions also appear in Iceberg or Delta metadata.
