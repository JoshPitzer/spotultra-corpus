---
plane: Kusto
spotultra_id: "2"
operation_id: Kusto_RunManagementCommand
capability: kql/query-endpoint/run-management-command
method: POST
path: /v1/rest/mgmt
host: {queryServiceUri}
is_write: true
document: disambiguation
---

# Kusto 2 — Kusto_RunManagementCommand

## Commonly confused with

### Kusto 1 — Kusto_RunQuery

Kusto 1 runs queries in read-only mode. This operation runs management commands, which start with a dot and may change the database.

Choose Kusto 1 when: the statement is a query that reads data.
Choose this operation when: the statement starts with a dot.

### Fabric 395 — Items_GetKQLDatabase

Fabric 395 returns the database's properties, among them the query service address this operation is sent to. It returns no data from the tables.

Choose Fabric 395 when: you need the database's address, name or type.
Choose this operation when: you want to run a management command in the database.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Fabric 402 replaces the database's whole definition as an item. This operation runs one command.

Choose Fabric 402 when: you deploy a complete definition.
Choose this operation when: you make one change, or show something, with a KQL command.
