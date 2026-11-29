---
plane: PowerBI
spotultra_id: "154"
operation_id: Dataflows_GetDataflowDataSources
capability: dataflows/dataflow-sub-resources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 154 — Dataflows_GetDataflowDataSources

## Commonly confused with

### PowerBI 157 — Dataflows_GetDataflowTransactions

This operation lists the data sources a dataflow's queries reference; sibling 157 instead lists the dataflow's refresh transactions — the history and status of refresh runs, not what the dataflow connects to.

Choose PowerBI 157 when: you need to know when a dataflow last refreshed, whether a refresh succeeded, or the status of an in-progress refresh.
Choose this operation when: you need to know which data sources and connections a dataflow's queries are built on.

### PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

This operation lists the data sources a dataflow's queries reference; sibling 158 instead lists the other dataflows in the same workspace that this dataflow depends on.

Choose PowerBI 158 when: you need to trace which upstream dataflows within the workspace feed into this one.
Choose this operation when: you need the external data sources (databases, feeds, gateways) the dataflow connects to, not its dataflow-to-dataflow dependencies.
