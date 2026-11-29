---
plane: Fabric
spotultra_id: "426"
operation_id: Tables_LoadTable
capability: lakehouse/tables/load
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 426 — Tables_LoadTable

## Spec source

`tools/sources/authoring/lakehouse/actions/tables.json` — the operation located by `"x-spotultra-spotultra-id": "426"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/tables.json` (spec record)

"Starts a load table operation and returns the operation status URL in the response location header." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"]["post"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"]["post"].description`)
Permissions: "Write permission to the lakehouse item." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"]["post"].description`)
Required Delegated Scopes: "Lakehouse.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"]["post"].description`)
Request body (`LoadTableRequest`): `pathType` (required) — "The type of `relativePath`, either file or folder" (`definitions["lakehouse.LoadTableRequest"].properties.pathType.description`); `relativePath` (required) — "The relative path of the data file or folder" (`definitions["lakehouse.LoadTableRequest"].properties.relativePath.description`); `fileExtension` (optional); `formatOptions` (optional, Csv or Parquet); `mode` (optional) — "The load table operation mode, overwrite or append" (`definitions["lakehouse.LoadTableRequest"].properties.mode.description`); `recursive` (optional boolean) — "Indicates whether to search data files recursively or not, when loading a table from a folder." (`definitions["lakehouse.LoadTableRequest"].properties.recursive.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/tables/load-table

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: "POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"
URI parameters: `workspaceId`, `lakehouseId`, and `tableName` (the table name), all required path parameters.
Responses: `202 Accepted` means the load-table request was accepted and the operation is still running, with `Location`, `x-ms-operation-id`, and `Retry-After` headers. `429 Too Many Requests` means the rate limit was exceeded. Other status codes: `UnknownError` (some error occurred).
The request is a `POST` to `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load` whose body requires string `relativePath` and `pathType` (`File` or `Folder`) and accepts optional `fileExtension`, `mode` (`Overwrite` or `Append`), boolean `recursive` and `formatOptions` (`format` `Csv` or `Parquet`, with `header` and `delimiter` for CSV). It returns a 202 with a `Location` header pointing at the long-running operation (`/v1/operations/{operationId}`), an `x-ms-operation-id` header, and a `Retry-After` header.

### https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-api#list-the-tables-in-a-lakehouse

Microsoft states that the List Tables and Load Table endpoints do not support schema-enabled lakehouses, that against one they answer HTTP 400 `UnsupportedOperationForSchemasEnabledLakehouse`, and that a table of such a lakehouse is loaded with the schema-scoped load endpoint (Fabric 424). This note was read on 2026-11-26; it is not in the documentation at the pinned commit.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+formatOptions.header]`
- `body.members[+formatOptions.delimiter]`
- `body.discriminators`
