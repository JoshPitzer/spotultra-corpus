---
plane: Fabric
spotultra_id: "425"
operation_id: Tables_ListTables
capability: lakehouse/tables/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 425 — Tables_ListTables

## Spec source

`tools/sources/authoring/lakehouse/actions/tables.json` — the operation located by `"x-spotultra-spotultra-id": "425"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/tables.json` (spec record)

"Returns a list of lakehouse Tables." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].description`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].description`)
Required Delegated Scopes: "Lakehouse.Read.All or Lakehouse.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].description`)
URI parameters: `workspaceId`, `lakehouseId` (required path parameters); `continuationToken` (optional query) — "Token to retrieve the next page of results, if available" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].parameters[3].description`); `maxResults` (optional query, integer, minimum 1, maximum 100) — "The maximum number of results per page to return." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/tables/list-tables

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: "GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables" with optional parameters "?maxResults={maxResults}&continuationToken={continuationToken}"
Responses: `200 OK` on success, with a body of type `Tables`; `429 Too Many Requests` once the service rate limit has been exceeded, with a `Retry-After` header; other status codes carry `UnknownError`, meaning an unspecified error occurred.
The `Tables` response includes `continuationToken`, `continuationUri`, and `data` (an array of `Table` objects). Each `Table` includes `type` (Managed or External), `name`, `location` (e.g. an `abfss://...` OneLake path), and `format` (e.g. "Delta").

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/lakehouse-schemas.md

To list tables, schemas, or get table details, use the OneLake table APIs for Delta.

### https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-api#list-the-tables-in-a-lakehouse

Microsoft states that the List Tables and Load Table endpoints do not support schema-enabled lakehouses, that against one they answer HTTP 400 `UnsupportedOperationForSchemasEnabledLakehouse`, and that the tables of such a lakehouse are listed with the OneLake table APIs for Delta. This note was read on 2026-11-26; it is not in the documentation at the pinned commit, which is why only the sentence above is quoted.

## Service behaviour

On 2026-11-27 (UTC), in a development tenant, this operation on a schema-enabled lakehouse answered 400 with `errorCode` `UnsupportedOperationForSchemasEnabledLakehouse` and the message `The operation is not supported for Lakehouse with schemas enabled.`, as Microsoft documents. OneLake 62 and OneLake 64 list the schemas and tables of such a lakehouse.
