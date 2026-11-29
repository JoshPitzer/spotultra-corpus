---
plane: Fabric
spotultra_id: "219"
operation_id: QueryExecution_ExecuteQuery
capability: dataflows/execute-query/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 219 — QueryExecution_ExecuteQuery

## 1. Pulling live query results into an external application

A team building a custom reporting tool wants to pull the current output of one specific query from a dataflow directly into their application. Executing that named query streams the result back in Apache Arrow format, ready for the application to consume without waiting on the dataflow's scheduled refresh.

## 2. Testing a modified query before saving it to the dataflow

A developer wants to try out a change to a dataflow's transformation logic before committing it to the dataflow's saved definition. Supplying a custom mashup document with the execute-query request runs the modified logic against the dataflow and streams back the result, letting the developer validate the change first.

## 3. Spot-checking a query's output during troubleshooting

While investigating unexpected numbers in a report, an analyst wants to see exactly what one specific query in the underlying dataflow currently returns. Executing that query on demand streams its live result, letting the analyst compare it against what the report is showing.
