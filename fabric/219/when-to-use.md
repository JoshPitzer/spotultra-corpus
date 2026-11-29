---
plane: Fabric
spotultra_id: "219"
operation_id: QueryExecution_ExecuteQuery
capability: dataflows/execute-query/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/executeQuery
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 219 — QueryExecution_ExecuteQuery

## Use this when

- You want to pull the live result of a specific query in a dataflow directly into another application or process.
- You need to test a modified version of a dataflow's mashup logic without permanently changing the dataflow's saved definition.
- You want to stream data out of a dataflow programmatically rather than waiting for its scheduled refresh output.
- You're building an integration that reads a dataflow's query results in Apache Arrow format.
- You need to validate that a specific query in a dataflow still runs correctly and returns the expected shape of data.
- You want on-demand access to a dataflow query's output for downstream analysis, without going through the dataflow's normal refresh-and-store cycle.
