---
plane: OneLake
spotultra_id: "82"
operation_id: OneLakeTable_SetAdditionalMetadata
capability: onelake/table-metadata/set-additional-metadata
method: POST
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 82 — OneLakeTable_SetAdditionalMetadata

## Use this when

- I want to add a business description and owner tags to a lakehouse table.
- I need to document what each column of a table means.
- I want to update table metadata through a table shortcut, where Iceberg commits aren't allowed.
- I'm syncing descriptions and tags from a data catalog into OneLake.
