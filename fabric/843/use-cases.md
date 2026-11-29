---
plane: Fabric
spotultra_id: "843"
operation_id: Activations_QueryActivations
capability: reflexes/reflex/query-activations
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 843 — Activations_QueryActivations

## 1. Discovering the activation tables

An analyst new to a Reflex item finds it with fabric/559, then calls this operation with `.show tables` to list its activation tables, and with `.show table {tableName} cslschema` to see one table's columns.

## 2. Reviewing recent activations

After an alert storm, an engineer runs a KQL query through this operation that filters one activation table to the last day and summarises by hour. The `PrimaryResult` table shows when the rule fired most often.

## 3. Feeding an activation report

A scheduled job runs an aggregation query against the Reflex each morning with this operation and writes the returned rows to a dashboard. It keeps queries specific to named tables because `union *` is rejected.
