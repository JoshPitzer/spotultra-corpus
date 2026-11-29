---
plane: Fabric
spotultra_id: "422"
operation_id: LivySessions_GetLivySession
capability: lakehouse/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 422 — LivySessions_GetLivySession

## Use this when

- You already know a Livy session's ID and want its full details without listing every session on the Lakehouse.
- You need to check why a specific Spark job was cancelled or failed, including its cancellation reason.
- You want to see the exact driver and executor resources (memory, cores, executor count) a specific Spark session used.
- You're tracking the precise timing (queued, running, total duration) of one known Spark job run.
- An automated monitoring or alerting process needs to poll the current state of a specific Livy session by ID.
