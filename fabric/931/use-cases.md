---
plane: Fabric
spotultra_id: "931"
operation_id: LivySessions_GetLakehouseDriverLog
capability: lakehouse/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 931 — LivySessions_GetLakehouseDriverLog

## 1. Seeing what a maintenance run did

A table was optimized and the effect is smaller than expected. The driver log of the maintenance session shows what Spark did with it.

## 2. Looking into a failed Livy session

A session opened on the lakehouse through the Livy API ended as failed. Its driver log holds the messages Spark wrote until then.

## 3. Reading a long log to its end

The `stderr` of a session is longer than 1 MB. The operation returns it whole, so the last messages before the end are there.
