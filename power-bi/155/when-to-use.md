---
plane: PowerBI
spotultra_id: "155"
operation_id: Dataflows_UpdateRefreshSchedule
capability: dataflows/refresh-dataflow/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 155 — Dataflows_UpdateRefreshSchedule

## Use this when

- You want a dataflow to refresh automatically on a recurring daily or weekly schedule.
- You need to change the times of day a dataflow's automatic refresh runs.
- You want to add or remove which days of the week a dataflow refreshes on.
- You need to turn off a dataflow's recurring refresh schedule without deleting the dataflow.
- You want to switch the time zone a dataflow's refresh times are interpreted in.
- You need to set up a dataflow's refresh schedule from a service principal as part of an automated deployment.
- You want to control whether an email notification is sent when a scheduled refresh fails.
