---
plane: PowerBI
spotultra_id: "156"
operation_id: Dataflows_RefreshDataflow
capability: dataflows/refresh-dataflow/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 156 — Dataflows_RefreshDataflow

## Commonly confused with

### PowerBI 155 — Dataflows_UpdateRefreshSchedule

This sibling does not run a refresh at all; it creates or updates the recurring schedule that determines when future refreshes happen automatically, on which days and at which times.

Choose PowerBI 155 when: the goal is to set up or change the recurring schedule that determines when future refreshes happen automatically.
Choose this operation when: the goal is to make the dataflow refresh immediately, one time, right now.
