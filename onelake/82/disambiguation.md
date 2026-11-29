---
plane: OneLake
spotultra_id: "82"
operation_id: OneLakeTable_SetAdditionalMetadata
capability: onelake/table-metadata/set-additional-metadata
method: POST
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: true
document: disambiguation
---

# OneLake 82 — OneLakeTable_SetAdditionalMetadata

## Commonly confused with

### OneLake 81 — OneLakeTable_GetAdditionalMetadata

Same route with GET: reads the descriptions and tags without changing them.

Choose OneLake 81 when: you only need to read the metadata, or are about to edit it.

### OneLake 77 — OneLakeIceberg_CommitTable

Commits changes to a native Iceberg table's own metadata, such as its schema, snapshots or properties; it can't be used through table shortcuts or on the virtual Iceberg metadata of Delta tables.

Choose OneLake 77 when: you are changing the table's Iceberg metadata, not its descriptions and tags.

### OneLake 33 — Blob_SetMetadata

Sets name-value metadata on a single file through the Blob interface, not on a table or its columns.

Choose OneLake 33 when: the metadata belongs to a file rather than a table.
