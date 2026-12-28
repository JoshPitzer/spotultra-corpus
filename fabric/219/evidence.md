---
plane: Fabric
spotultra_id: "219"
operation_id: QueryExecution_ExecuteQuery
capability: dataflows/execute-query/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 219 — QueryExecution_ExecuteQuery

## Spec source

`tools/sources/authoring/dataflows/actions/execute-query.json` — the operation located by `"x-spotultra-spotultra-id": "219"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/execute-query.json` (spec record)

"Executes a specified query against a dataflow and streams the results in the format specified by the `Accept` header. The default format is Apache Arrow. Supports using custom mashup documents for advanced scenarios." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].description`)
Permissions: "The caller must have *execute* permissions for the dataflow." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].description`)
Required Delegated Scopes: "Dataflow.Execute.All or Item.Execute.All." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].description`)
Limitations: "Queries can run for a maximum of 90 seconds." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].description`)
Request body: an `ExecuteQueryRequest` with a required `queryName` ("The name of the query to execute from the dataflow (or from the custom mashup document if provided)" (`definitions["dataflow.ExecuteQueryRequest"].properties.queryName.description`)) and an optional `customMashupDocument` ("Optional custom mashup document to override the dataflow's default mashup" (`definitions["dataflow.ExecuteQueryRequest"].properties.customMashupDocument.description`)).
Common error `DataflowExecuteQueryError`: "Query execution failed. Some possible reasons include: the specified query name is invalid or empty, the custom mashup document is invalid, or the specified query name was not found in the dataflow (or in the custom mashup document if provided)." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].responses.default.description`)
200: "For both Arrow versions, errors encountered during query execution or streaming will be in an additional column named 'PQ Arrow Metadata'." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery"]["post"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/query-execution/execute-query

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response formats: the `Accept` header selects which media type the response uses. The set of formats it can request may grow over time; at the moment it holds just one, Apache Arrow streaming. Media type `application/vnd.apache.arrow.stream` requires the `pq-arrow-version` parameter: version 2 brings better streaming performance but cannot serve a dataflow behind an on-premises data gateway, whereas version 1 carries no such restriction and suits any dataflow, gateway-connected ones included. A request that sends no `Accept` header gets `application/vnd.apache.arrow.stream;pq-arrow-version=1` by default.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery`.
Responses: 200 OK streams the query result as Apache Arrow IPC, with failures during execution or streaming carried in the stream's extra `PQ Arrow Metadata` column (quoted above); 202 Accepted means the query is still running, tracked via `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 Too Many Requests indicates the rate limit was exceeded; other status codes include the common error `DataflowExecuteQueryError`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a query of 100 seconds answered 200 with the right row. Queries made to last 4 and 9 minutes both ended after about 230 seconds with 200 and a file that held "Timeout expired". No query answered 202.

Queries whose source lacked credentials answered 200, with a file of one row that held the error in the column `PQ Arrow Metadata`. Nothing outside the file showed it.

A query of four rows turned the texts "1", "x", an empty value and "y" into numbers. With `application/vnd.apache.arrow.stream;pq-arrow-version=1`, the rows of "x" and "y" had an empty value and nothing in `PQ Arrow Metadata`, like the row that was really empty. With `application/vnd.apache.arrow.stream;pq-arrow-version=2`, both had their error there. Each version was sent twice, with the same result. No dataflow behind a gateway was tried.

A request for JSON and one for CSV were refused with 400: only the Arrow format is supported.

A file was read with pyarrow. Twice, the rows were read by a temporary Python notebook: it sent the same request with a token from `notebookutils.credentials.getToken('pbi')`, opened the answer with `pyarrow.ipc.open_stream`, and returned the rows as its exit value. Six more notebooks did so with version 2.
