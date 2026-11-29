---
plane: Fabric
spotultra_id: "424"
operation_id: Tables_Load_Schema_Table_(beta)
capability: lakehouse/tables/load-schema-table
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 424 — Tables_Load_Schema_Table_(beta)

## Spec source

`tools/sources/authoring/lakehouse/actions/tables.json` — the operation located by `"x-spotultra-spotultra-id": "424"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/tables.json` (spec record)

"Starts a load table operation for a table within a schema enabled lakehouse and returns the operation status URL in the response location header." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. **When calling this API, callers must specify `true` as the value for the query parameter `beta`.**" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].description`)
Permissions: "Write permission to the lakehouse item." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].description`)
Required Delegated Scopes: "Lakehouse.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].description`)
URI parameters: `workspaceId`, `lakehouseId`, `schemaName` (the schema name), `tableName` (the table name), and required query parameter `beta` — "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].parameters[4].description`)
Request body (`LoadTableRequest`): `pathType` (required) — "The type of `relativePath`, either file or folder" (`definitions["lakehouse.LoadTableRequest"].properties.pathType.description`); `relativePath` (required) — "The relative path of the data file or folder" (`definitions["lakehouse.LoadTableRequest"].properties.relativePath.description`); `fileExtension` (optional); `formatOptions` (optional, Csv or Parquet); `mode` (optional) — "The load table operation mode, overwrite or append." (`definitions["lakehouse.LoadTableRequest"].properties.mode.description`)
Common error code: "UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/tables/load-schema-table(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: "POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta={beta}"
Responses: `202` means the request was taken and the table load is still running, with `Location`, `x-ms-operation-id` and `Retry-After` headers; `429` means the service's rate limit was hit; other statuses carry the common error code `UnknownError`.
The request loads a table inside a named schema with a `POST` to `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load` carrying the required boolean `beta` query parameter, and gets back a 202 whose `Location` header points at the long-running operation (`/v1/operations/{operationId}`) for tracking progress.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+formatOptions.header]`
- `body.members[+formatOptions.delimiter]`
- `body.discriminators`
