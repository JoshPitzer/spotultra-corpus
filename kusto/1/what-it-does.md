---
plane: Kusto
spotultra_id: "1"
operation_id: Kusto_RunQuery
capability: kql/query-endpoint/run-query
method: POST
path: /v1/rest/query
host: {queryServiceUri}
is_write: false
document: what-it-does
---

# Kusto 1 — Kusto_RunQuery

## Operation

POST `/v1/rest/query` — Kusto plane, `{queryServiceUri}`.

## What it does

This operation runs a KQL query on one Fabric KQL database and returns its rows. The query is sent to the database's own query service, whose address is the `queryServiceUri` that fabric/395 returns, and the request always runs in read-only mode.

`db` names the database (its display name in Fabric) and `csl` holds the query text. `properties`, when given, is the text of a JSON object with request properties such as a timeout or query parameters.

## What it returns or changes

It changes nothing. The answer is a JSON document, delivered as a file, with a `Tables` array. Each table has `Columns` (name and type) and `Rows`, one array per row in column order. Besides the query's own tables there are tables about its properties and status, and a last table that lists the others with their kind; the rows of the query are in the tables of kind `QueryResult`.

## Who can call it and at what scope

A signed-in user or a service principal with access to the database can call it. Its reach is the one database named in `db`, on the service named by `queryServiceUri`; the caller's rights in that database decide what the statement may do. The token is one for the Kusto service, not for the Fabric API. Microsoft's pages for this API name no delegated scope.

## Limitations

By default a result stops being valid above 500,000 rows or 64 MB. A `200` answer means only that the query started: a later failure, going over a limit included, is reported inside the document, and the rest of that result must then be ignored. Management commands, which start with a dot, go to kusto/2.
