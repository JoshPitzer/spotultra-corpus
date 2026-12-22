---
plane: Kusto
spotultra_id: "2"
operation_id: Kusto_RunManagementCommand
capability: kql/query-endpoint/run-management-command
method: POST
path: /v1/rest/mgmt
host: {queryServiceUri}
is_write: true
document: what-it-does
---

# Kusto 2 — Kusto_RunManagementCommand

## Operation

POST `/v1/rest/mgmt` — Kusto plane, `{queryServiceUri}`.

## What it does

This operation runs a KQL management command, a statement that starts with a dot, on one Fabric KQL database. The command is sent to the database's own query service, whose address is the `queryServiceUri` that fabric/395 returns.

`db` names the database (its display name in Fabric) and `csl` holds the command text. `properties`, when given, is the text of a JSON object with request properties such as a timeout.

## What it returns or changes

The command decides. `.show` commands only report; others create, change or drop tables, functions, policies and data. The request does not say which kind it is, so the operation counts as a write whatever the command. The answer is a JSON document, delivered as a file, with a `Tables` array, in most cases of one table with its `Columns` and `Rows`.

## Who can call it and at what scope

A signed-in user or a service principal with access to the database can call it. Its reach is the one database named in `db`, on the service named by `queryServiceUri`; the caller's rights in that database decide what the statement may do. The token is one for the Kusto service, not for the Fabric API. Microsoft's pages for this API name no delegated scope.

## Limitations

A command that changes something takes effect at once. A `200` answer means only that the command started: a later failure is reported inside the document. Queries that only read data go to kusto/1.
