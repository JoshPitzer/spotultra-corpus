---
plane: Kusto
spotultra_id: "1"
operation_id: Kusto_RunQuery
capability: kql/query-endpoint/run-query
method: POST
path: /v1/rest/query
host: {queryServiceUri}
is_write: false
document: when-to-use
---

# Kusto 1 — Kusto_RunQuery

## Use this when

- You have a KQL query and want its rows from one Fabric KQL database.
- You want to be sure that running a query cannot change data.
- You need a larger result than the 1,000 rows the `microsoft/eventhouse` server returns.
- You need several result tables from one KQL request.
- You already have, or can read, the database's `queryServiceUri`.
