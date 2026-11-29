---
plane: PowerBI
spotultra_id: "158"
operation_id: Dataflows_GetUpstreamDataflowsInGroup
capability: dataflows/dataflow-sub-resources/get-upstream-dataflows
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

## Commonly confused with

### PowerBI 154 — Dataflows_GetDataflowDataSources

This sibling lists the external data sources a dataflow's queries connect to (servers, databases, URLs, gateways), not the other dataflows it depends on.

Choose PowerBI 154 when: you need to know which external systems (databases, files, services) a dataflow pulls data from.
Choose this operation when: you need to know which other dataflows in the workspace feed into this one.

### PowerBI 157 — Dataflows_GetDataflowTransactions

This sibling lists a dataflow's own refresh transaction history (transaction IDs, refresh type, start/end times, status), not its upstream dependencies.

Choose PowerBI 157 when: you need to review or audit a dataflow's past refresh runs.
Choose this operation when: you need to know which other dataflows this dataflow depends on.
