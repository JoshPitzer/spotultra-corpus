---
plane: OneLake
spotultra_id: "82"
operation_id: OneLakeTable_SetAdditionalMetadata
capability: onelake/table-metadata/set-additional-metadata
method: POST
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: true
document: what-it-does
---

# OneLake 82 — OneLakeTable_SetAdditionalMetadata

## Operation

POST `/common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Replaces the descriptions and key-value tags stored for a table and its columns in a Fabric data item. Preview; it is not a partial update.

## What it returns or changes

Replaces the table's whole additional metadata with the request body: table `description` and `tags`, and `columns` entries with `columnName`, `description` and `tags`. Anything left out is removed; a body with only `description` clears the table tags and every column's description and tags. A `200 OK` response returns the resulting metadata.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal with write access to the target data item: a workspace or item role that allows writes, or ReadWrite through a OneLake data access role. The request is scoped to one table in one schema of one item. Through an internal OneLake table shortcut, the caller needs permission on both the shortcut path and the target table path (for passthrough shortcuts).

## Limitations

- In preview; behaviour can change.
- To change only some values, read the metadata with onelake/81, edit it and send it all back. There is no documented concurrency check, so coordinate writers.
- Descriptions are limited to 1,024 characters, tag keys to 128 and tag values to 256. `columnName` must name an existing column.
- Workspace and item must be given as GUIDs; schema and table names are URL-encoded path segments.
- Called on an internal OneLake table shortcut, it replaces the target table's metadata, visible through both the shortcut and the table.
