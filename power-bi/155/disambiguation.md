---
plane: PowerBI
spotultra_id: "155"
operation_id: Dataflows_UpdateRefreshSchedule
capability: dataflows/refresh-dataflow/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 155 — Dataflows_UpdateRefreshSchedule

## Commonly confused with

### PowerBI 156 — Dataflows_RefreshDataflow

This sibling triggers a refresh right now, a single on-demand run, rather than configuring when future refreshes will happen on their own.

Choose PowerBI 156 when: the goal is to make the dataflow refresh immediately, one time, right now.
Choose this operation when: the goal is to set up or change the recurring schedule that determines when future refreshes happen automatically.
