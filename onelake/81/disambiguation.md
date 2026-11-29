---
plane: OneLake
spotultra_id: "81"
operation_id: OneLakeTable_GetAdditionalMetadata
capability: onelake/table-metadata/get-additional-metadata
method: GET
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 81 — OneLakeTable_GetAdditionalMetadata

## Commonly confused with

### OneLake 82 — OneLakeTable_SetAdditionalMetadata

Same route with POST: replaces the descriptions and tags instead of reading them.

Choose OneLake 82 when: you want to change the metadata.

### OneLake 67 — OneLakeIceberg_GetTable

Returns the table's Iceberg metadata: schema, snapshots, location and properties, not the descriptions and tags kept by this API.

Choose OneLake 67 when: you need the table's structure or storage details.

### OneLake 63 — OneLakeDelta_GetTable

Returns the table's metadata through the Delta (Unity Catalog-compatible) endpoint.

Choose OneLake 63 when: your client uses the Delta metadata API.
