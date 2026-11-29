---
plane: OneLake
spotultra_id: "82"
operation_id: OneLakeTable_SetAdditionalMetadata
capability: onelake/table-metadata/set-additional-metadata
method: POST
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 82 — OneLakeTable_SetAdditionalMetadata

## 1. Document a new table

After creating a table with onelake/76, a team sets its description, `domain` and `owner` tags and a description for the key column with onelake/82, then checks the result with onelake/81.

## 2. Change one column description safely

A steward reads the current metadata with onelake/81, edits one column's description in that document, and sends the whole document with onelake/82 so the other descriptions and tags survive.

## 3. Sync from an external catalog

A nightly job builds the complete metadata for each table from the company's catalog and writes it with onelake/82; because the call replaces everything, the catalog stays the single source of truth.
