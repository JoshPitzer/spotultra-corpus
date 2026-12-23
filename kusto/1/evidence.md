---
plane: Kusto
spotultra_id: "1"
operation_id: Kusto_RunQuery
capability: kql/query-endpoint/run-query
method: POST
path: /v1/rest/query
host: {queryServiceUri}
is_write: false
document: evidence
---

# Kusto 1 — Kusto_RunQuery

## Spec source

`tools/sources/authoring/kql/actions/query-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "1"` on the Kusto plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/dataexplorer-docs-pr.git
- Commit: `4c5fabc269cd5c73f1e20d7069b89a1bd30dc952`, committed 2024-11-22
- Location: `data-explorer/kusto/api/rest/request.md` ## Request verb and resource / ## Request headers / ## Request parameters / ## Body
- https://learn.microsoft.com/kusto/api/rest/request?view=microsoft-fabric

## Documentation sources

### https://learn.microsoft.com/kusto/api/rest/request?view=microsoft-fabric

The facts below are stated in this card's own words. The repository named under Upstream source is not public; its commit is the one the page's metadata names, and the date given there is the page's update date.

- Interface: `POST /v1/rest/query` with the JSON body members `csl`, `db` and `properties`.
- The page's request body example gives `properties` both as JSON text and as an object. The contract takes the text form.
- The page asks for `Accept: application/json` on every request, which is the client's default, so the contract declares no such input.
- The header `x-ms-readonly` makes the service run the request in read-only mode, which is why this operation is recorded as a read. The contract fixes it to `true`; the page gives no value.

### https://learn.microsoft.com/kusto/api/rest/response?view=microsoft-fabric

- A `200` body is a JSON object whose `Tables` hold `TableName`, `Columns` (`ColumnName`, `DataType`, `ColumnType`) and `Rows`.
- `200` is sent when processing starts, so a failure after it is reported inside the body.
- The response page describes the tables that accompany a query's own results, and the last table, which lists the others with their `Ordinal`, `Kind`, `Name` and `Id`.

### https://learn.microsoft.com/kusto/concepts/query-limits?view=microsoft-fabric

- Default limits on a query result: 500,000 records and 64 MB. Going over either is a failure inside the `200` body.

### https://learn.microsoft.com/kusto/api/rest/authentication?view=microsoft-fabric

- The page shows how a user and a service principal get a token for the service. It names no delegated scope, so the spec copy's scope section says it is unresolved.

## Decisions

- **Host.** The service has one address per database, so `host` is the input `queryServiceUri`, taken from fabric/395 `properties.queryServiceUri`.
- **Database name.** The database's display name in Fabric is sent as `db`; `servers/microsoft/eventhouse/executeQuery/databaseName.md` records that it is accepted.
- **Answer.** A row may hold a value of any type, which a response member cannot declare, so the answer is delivered as a file (`private_artifact_output`). Its `maximum_bytes` of 1073741824 is the corpus's own ceiling, not a limit Microsoft states.
