---
plane: Fabric
spotultra_id: "931"
operation_id: LivySessions_GetLakehouseDriverLog
capability: lakehouse/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Take `livyId` from the session whose `jobInstanceId` is the ID of the run; `appId` is the `sparkApplicationId` of the same session. Read `stdout` first, then `stderr`. A run without a session has no log here; its `failureReason` (fabric/368) says why.
---

# Fabric 931 — LivySessions_GetLakehouseDriverLog

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}/applications/{appId}/logs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the driver log of one Spark session of a lakehouse, such as a table maintenance run or a session opened through the Livy API. It holds what the session printed and Spark's own messages.

The session is named by `livyId` and its application by `appId`. Both stand in one record of fabric/421, as `livyId` and `sparkApplicationId`. `fileName` chooses one of the two files of the log.

## What it returns or changes

The reply is the chosen file as text, whole up to 1 GB. `stdout` is short. `stderr` holds Spark's own messages and can be longer than 1 MB. The operation changes nothing.

## Who can call it and at what scope

The result is one log of one lakehouse. The caller must have read permission for the lakehouse. The required delegated scopes are Lakehouse.Read.All, Lakehouse.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal and managed identity.

## Limitations

A maintenance run that Fabric refused at its start has no session and no log; its `failureReason` says why. The refresh of materialized lake views did not appear among the lakehouse's sessions, so its log is not reached here.

The log is that of the last attempt of the application. It holds whatever the code printed, which can include data.
