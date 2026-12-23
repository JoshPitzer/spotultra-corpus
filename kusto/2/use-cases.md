---
plane: Kusto
spotultra_id: "2"
operation_id: Kusto_RunManagementCommand
capability: kql/query-endpoint/run-management-command
method: POST
path: /v1/rest/mgmt
host: {queryServiceUri}
is_write: true
document: use-cases
---

# Kusto 2 — Kusto_RunManagementCommand

## 1. Listing the tables of a database

Before writing a query, a person wants to know which tables a KQL database holds. A `.show tables` command returns them as one table.

## 2. Adding a table

A team needs a new table for incoming events. A `.create table` command with the column names and types creates it in the named database.

## 3. Changing how long data is kept

An owner wants a table to keep its data for a shorter time. A command that alters the table's retention policy applies the change.
