---
plane: OneLake
spotultra_id: "81"
operation_id: OneLakeTable_GetAdditionalMetadata
capability: onelake/table-metadata/get-additional-metadata
method: GET
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 81 — OneLakeTable_GetAdditionalMetadata

## Use this when

- I want to read the business description and tags of a lakehouse table.
- I need the column descriptions of a table to explain its fields.
- I'm about to change a table's descriptions or tags and need the current values first.
- I want to check the metadata a writer just set.
