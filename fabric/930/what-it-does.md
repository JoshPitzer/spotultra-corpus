---
plane: Fabric
spotultra_id: "930"
operation_id: LivySessions_GetSparkJobDefinitionDriverLog
capability: spark/spark-job-definition-livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Take `livyId` from the session whose `jobInstanceId` is the ID of the run; `appId` is the `sparkApplicationId` of the same session. A retried run has one session for each attempt: take a failed one by `state`. Read `stdout` first: the error of a Python job is near its end; `stderr` repeats it among Spark's own messages. A 404 means that there is no log; then only the `failureReason` of the run (fabric/368) can say why.
---

# Fabric 930 — LivySessions_GetSparkJobDefinitionDriverLog

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}/applications/{appId}/logs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the driver log of one run of a Spark job definition. It holds what the code printed and, when the run failed, the error that stopped it with the line of the file, which the run and the session do not give.

The session is named by `livyId` and its application by `appId`. Both stand in one record of fabric/611, as `livyId` and `sparkApplicationId`. `fileName` chooses one of the two files of the log.

## What it returns or changes

The reply is the chosen file as text, whole up to 1 GB. The error of a Python job is in `stdout`, near its end, with the traceback. It is in `stderr` too. The operation changes nothing.

## Who can call it and at what scope

The result is one log of one Spark job definition. The caller must have read permission for the Spark job definition. The required delegated scopes are SparkJobDefinition.Read.All, SparkJobDefinition.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal and managed identity.

## Limitations

Some failed runs have no log, and the service answers 404 for their application, for example when the driver could not start. A run that Fabric refused before it had an application has no `sparkApplicationId`. In both cases only the `failureReason` of the run is left.

The log is that of the last attempt of the application. It holds whatever the code printed, which can include data.
