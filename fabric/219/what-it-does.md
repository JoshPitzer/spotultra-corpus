---
plane: Fabric
spotultra_id: "219"
operation_id: QueryExecution_ExecuteQuery
capability: dataflows/execute-query/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: The rows are only in the Arrow file that comes back. A query that failed also answers 200: its error is then only in the file, in the column `PQ Arrow Metadata`. With Arrow version 1, the default, a single value that failed comes back empty, without its error: to check data, send `Accept` as `application/vnd.apache.arrow.stream;pq-arrow-version=2`, which does not work for a dataflow behind an on-premises data gateway. Read the file before you report a result, with `pyarrow.ipc.open_stream`; a temporary Python notebook can send the same request, with the token from `notebookutils.credentials.getToken('pbi')`, and return the rows.
---

# Fabric 219 — QueryExecution_ExecuteQuery

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation executes a single named query from a specified dataflow and streams the query's result back to the caller, rather than refreshing the dataflow's stored output. The caller names which query to run; the operation optionally accepts a custom mashup document to override the dataflow's default mashup for advanced scenarios, letting the caller run modified logic without changing the dataflow's saved definition. It supports long-running operations, since query execution and result streaming can take time.

## What it returns or changes

On success, the result is streamed in Apache Arrow format — the only response format currently offered — negotiated via the request's `Accept` header. The `Accept` header's `pq-arrow-version` parameter selects between version 1 (compatible with all dataflows, including those using an on-premises data gateway) and version 2 (better streaming performance, but not supported for gateway-connected dataflows); if omitted, version 1 is used by default. Errors encountered while executing or streaming the query are reported in an extra column named "PQ Arrow Metadata" within the returned data rather than as a separate error payload. With version 1, a single value that failed is null there, without its error; version 2 gives the error. This operation returns query results; it does not persist or change the dataflow's stored data.

## Who can call it and at what scope

Effects and results are scoped to the single dataflow identified in the request, not tenant-wide. The caller must have execute permissions for the dataflow, and must hold the `Dataflow.Execute.All` or `Item.Execute.All` delegated scope. Both user identities and service principal or managed identities are supported.

## Limitations

A query that runs for too long ends after about 230 seconds with a 200 answer whose file holds a timeout error; Microsoft states a maximum of 90 seconds, but a query of 100 seconds returned its row. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. The common error `DataflowExecuteQueryError` can occur if the query name is invalid or empty, the custom mashup document is invalid, or the named query cannot be found. Apache Arrow is currently the only supported response format, and Arrow version 2 is unavailable for dataflows connected through an on-premises data gateway.
