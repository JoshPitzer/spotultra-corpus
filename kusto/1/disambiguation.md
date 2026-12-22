---
plane: Kusto
spotultra_id: "1"
operation_id: Kusto_RunQuery
capability: kql/query-endpoint/run-query
method: POST
path: /v1/rest/query
host: {queryServiceUri}
is_write: false
document: disambiguation
---

# Kusto 1 — Kusto_RunQuery

## Commonly confused with

### Kusto 2 — Kusto_RunManagementCommand

Kusto 2 runs management commands, which start with a dot and may change the database. This operation runs queries, in read-only mode.

Choose Kusto 2 when: the statement starts with a dot.
Choose this operation when: the statement is a query that reads data.

### Fabric 395 — Items_GetKQLDatabase

Fabric 395 returns the database's properties, among them the query service address this operation is sent to. It returns no data from the tables.

Choose Fabric 395 when: you need the database's address, name or type.
Choose this operation when: you want the rows a query gives.
