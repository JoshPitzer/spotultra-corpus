---
plane: Fabric
spotultra_id: "931"
operation_id: LivySessions_GetLakehouseDriverLog
capability: lakehouse/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 931 — LivySessions_GetLakehouseDriverLog

## Use this when

- A table maintenance run had a Spark session and you need to see what it did.
- A session opened on the lakehouse through the Livy API failed and you need its messages.
- You want Spark's own messages for a session of the lakehouse.
