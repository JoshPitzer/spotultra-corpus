---
plane: PowerBI
spotultra_id: "204"
operation_id: Reports_TakeOverInGroup
capability: reports/report-lineage/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 204 — Reports_TakeOverInGroup

## Use this when

- The original owner of a paginated report's data sources has left the team or lost access, and someone else in the workspace needs to become the owner so the report keeps showing its data and the credentials can be managed.
- You're consolidating ownership of paginated report data sources in a group workspace under a single service account or administrator.
- A paginated report no longer shows its data because the data source owner's credentials are no longer valid, and you need to take ownership so you can supply fresh credentials.
- You're reassigning responsibility for a paginated report's data connections as part of a workspace reorganization.
