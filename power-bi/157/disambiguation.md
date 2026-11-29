---
plane: PowerBI
spotultra_id: "157"
operation_id: Dataflows_GetDataflowTransactions
capability: dataflows/dataflow-sub-resources/get-transactions
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/transactions
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 157 — Dataflows_GetDataflowTransactions

## Commonly confused with

### PowerBI 154 — Dataflows_GetDataflowDataSources

This sibling lists the data sources a dataflow's queries reference, not the dataflow's run history.

Choose PowerBI 154 when: you need to know which external data sources (databases, files, services) a dataflow's queries pull from.
Choose this operation when: you need to know when a dataflow ran and what the outcome of each run was.

### PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

This sibling lists the other dataflows within the same workspace that this dataflow depends on, not the dataflow's run history.

Choose PowerBI 158 when: you need to know which dataflows in the workspace feed into this dataflow.
Choose this operation when: you need to know when a dataflow ran and what the outcome of each run was.
