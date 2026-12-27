---
plane: Fabric
spotultra_id: "324"
operation_id: Items_Execute_Query_(beta)
capability: graph/graph-model/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 324 — Items_Execute_Query_(beta)

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "324"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Executes a query on the specified graph model. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].summary`)
GraphModel item is currently in Preview. "This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].description`) "When calling this API, callers must specify `true` as the value for the query parameter `beta` (`preview` query parameter has been replaced by `beta`. For backward compatibility, `preview` is still supported and behaves the same as `beta`)." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].description`)
Permissions: The caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].description`)
URI parameter `beta` (required, boolean): "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].parameters[3].description`)
Request body: `query` (required, string) — "The query string." (`definitions["graphModel.ExecuteQueryRequest"].properties.query.description`)
Response 200 OK: "Query execution completed successfully. Results are in JSON format. Refer to the [MSFT GQL API] on how to read the data." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].responses["200"].description`) The response type is a file.
Common error codes: OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/execute-query(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta={beta}`.
The request body carries the required string `query` (a GQL query), and the 200 response is a file (root type `binary` in the contract) that holds the query results in JSON format; the contract defines no members for it. The documented sample shows the JSON holding a `status` block and a `result` block that gives the data's `kind` (for example `TABLE`), its `columns` and its `data` rows.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.

### https://learn.microsoft.com/fabric/graph/gql-query-api, https://learn.microsoft.com/fabric/graph/limitations and https://learn.microsoft.com/fabric/graph/gql-conformance

Read on 2026-12-24. Nothing here was tested against the service.
The query is written in GQL, the only language this operation takes. The page of this API says that every statement supported today returns a table, and reserves the reply without rows for statements that change data or the schema, in a later release. The limitations page says that neither kind is supported.
The conformance page lists `CREATE GRAPH` as partly supported (feature GC04), and refers to a schema example for it. That does not decide the matter for this operation: it describes the language, while the page of this API says what the operation answers today, and a graph that already exists is what the request names. A viewer role and a read scope are enough to call it.
So the operation is a read today. Look at the three pages again when any of them changes.
