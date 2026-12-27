Browses and manages the files and folders of one Fabric item's OneLake storage, set in `context`, and reads its Delta table metadata. Works on a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology. It cannot upload content: it returns commands to run yourself.

Use instead: `microsoft/warehouse` or `microsoft/eventhouse` to query table data; `spotultra/api-operations` `operation_plan` for a shortcut, OneLake setting or data access role whose workspaces, items or tables are named, which it resolves, and to upload through the gateway; `microsoft/fabric-core` for those when you already have every ID.

## Tools

- Browse: `onelake_list_files` (one folder level), `onelake_blob_list` (everything under a prefix), `onelake_list_items_data`.
- Read: `onelake_read_file` (text), `onelake_download_file` (up to 4 MB, binary as base64), `onelake_get_download_instructions` (larger files). To read several files, list the folder once, choose every file the job needs, and send all the reads in one turn.
- Tables: `onelake_list_namespaces`, `onelake_get_namespace`, `onelake_get_table_config`.
- Change: `onelake_create_directory`, `onelake_delete_file`, `onelake_blob_delete`, `onelake_delete_directory`, `onelake_get_upload_instructions`.
- `onelake_get_principal_access`: not a permission check; it reported no access for a user who could read and write.

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/onelake","tool":"<tool name>"}`.

- `onelake_list_namespaces`: `workspaceId`, `itemId`
- `onelake_list_files`: `path`, `recursive`, `workspaceId`, `itemId`
- `onelake_delete_file`: `path`, `workspaceId`, `itemId`
- `onelake_get_table_config`: `tableName`, `schemaName`, `workspaceId`, `itemId`
- `onelake_get_download_instructions`: `path`, `workspaceId`, `itemId`
- `onelake_blob_list`: `prefix`, `maxResults`, `workspaceId`, `itemId`
- `onelake_get_principal_access`: `workspaceId`, `itemId`
- `onelake_get_namespace`: `namespace`, `workspaceId`, `itemId`
- `onelake_read_file`: `path`, `workspaceId`, `itemId`
- `onelake_create_directory`: `path`, `workspaceId`, `itemId`
- `onelake_get_upload_instructions`: `path`, `sizeBytes`, `contentType`, `overwrite`, `workspaceId`, `itemId`
- `onelake_download_file`: `path`, `workspaceId`, `itemId`
- `onelake_delete_directory`: `path`, `recursive`, `workspaceId`, `itemId`
- `onelake_blob_delete`: `path`, `workspaceId`, `itemId`
- `onelake_list_items_data`: `workspaceId`, `itemId`

## Across tools

- Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse'"}` (or another item type): `itemId` is `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`. A SQL analytics endpoint or Activator gives empty listings; a semantic model or report fails with `upstream_discovery_failed`.
- Leave out an optional argument rather than sending `null`.
- Listings take no continuation input and may stop at a limit.
- Deletes are immediate: get the person's agreement first.
