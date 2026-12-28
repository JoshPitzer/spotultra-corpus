---
plane: Fabric
spotultra_id: "931"
operation_id: LivySessions_GetLakehouseDriverLog
capability: lakehouse/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 931 — LivySessions_GetLakehouseDriverLog

## Commonly confused with

### Fabric 422 — LivySessions_GetLivySession

This sibling returns the properties of one session of the lakehouse: its state, its times and its size. It does not hold the error of the code.

Choose Fabric 422 when: the state or the size of the session is enough.
Choose this operation when: the messages of the session are needed.

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling returns one run of any item, with its status and one failure reason, which is often general.

Choose Fabric 368 when: the status of the run is enough, or Fabric refused the run at its start.
Choose this operation when: the run had a Spark session and its own error is needed.

### Fabric 421 — LivySessions_ListLivySessions

This sibling lists the sessions of the lakehouse. It gives the two IDs this operation takes.

Choose Fabric 421 when: the session is not known yet.
Choose this operation when: the session is known and its log is needed.
