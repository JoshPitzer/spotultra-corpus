---
plane: PowerBI
spotultra_id: "158"
operation_id: Dataflows_GetUpstreamDataflowsInGroup
capability: dataflows/dataflow-sub-resources/get-upstream-dataflows
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

## Use this when

- You need to know which other dataflows in the workspace a given dataflow depends on before making a change to one of them.
- You're tracing a chain of linked dataflows to understand the order refreshes need to happen in.
- You want to confirm a dataflow has no upstream dependencies before deleting or moving it.
- You're building a dependency map of dataflows within a workspace and need each dataflow's upstream links.
- You're troubleshooting a stale or failed dataflow and want to check whether the problem originates in a dataflow it depends on.
- You need to identify which dataflows will be affected if an upstream dataflow's schema or data changes.
