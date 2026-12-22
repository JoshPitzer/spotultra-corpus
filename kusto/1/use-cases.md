---
plane: Kusto
spotultra_id: "1"
operation_id: Kusto_RunQuery
capability: kql/query-endpoint/run-query
method: POST
path: /v1/rest/query
host: {queryServiceUri}
is_write: false
document: use-cases
---

# Kusto 1 — Kusto_RunQuery

## 1. Counting events by day

An analyst wants the number of events per day in a KQL database. The database is read first for its query service address and display name, then the query is run, and the daily counts come back as rows.

## 2. Exporting a large result

A person needs tens of thousands of rows from a table. The query runs once and the whole result is saved as a file, up to the service's limits.

## 3. Checking a query without risk

Someone received a KQL statement and wants to see what it returns. The request runs in read-only mode, so it cannot alter the database.
