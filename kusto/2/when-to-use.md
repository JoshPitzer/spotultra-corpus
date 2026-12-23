---
plane: Kusto
spotultra_id: "2"
operation_id: Kusto_RunManagementCommand
capability: kql/query-endpoint/run-management-command
method: POST
path: /v1/rest/mgmt
host: {queryServiceUri}
is_write: true
document: when-to-use
---

# Kusto 2 — Kusto_RunManagementCommand

## Use this when

- You have a KQL management command, one that starts with a dot, to run on a Fabric KQL database.
- You want to list the tables, columns, functions or policies of a KQL database with a `.show` command.
- You need to create or change a table, function, mapping or policy with a KQL command.
- You already have, or can read, the database's `queryServiceUri`.
