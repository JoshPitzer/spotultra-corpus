---
plane: Fabric
spotultra_id: "612"
operation_id: LivySessions_GetLivySession
capability: spark/spark-job-definition-livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: The error of a failed session is not in this reply: read its driver log with fabric/930.
---

# Fabric 612 — LivySessions_GetLivySession

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full details of one specific Livy session belonging to a specific Spark Job Definition item. Given `workspaceId`, `sparkJobDefinitionId`, and the session's `livyId`, it returns that single run's complete recorded properties rather than a list of runs.

## What it returns or changes

The response is a single `LivySession` object. It includes identifying fields (`livyId`, `sparkApplicationId`, `livyName`, `origin`), outcome fields (`state`, `attemptNumber`, `maxNumberOfAttempts`, `cancellationReason`), attribution fields (`submitter`, `consumerId`, `item`, `itemType`, `itemName`, `creatorItem`, `jobInstanceId`), timing fields (`submittedDateTime`, `startDateTime`, `endDateTime`, queued/running/total durations), and compute sizing fields (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, dynamic executor allocation settings), plus `capacityId`, `operationName`, `runtimeVersion`, `isHighConcurrency`, and `livySessionItemResourceUri`. This is a read operation: it does not change any tenant state.

## Who can call it and at what scope

The result is scoped to the single Livy session identified in the request, within the single Spark Job Definition item named in the path — not to the whole workspace or tenant. The caller must have read permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.Read.All, SparkJobDefinition.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated. No pagination applies, since the response describes a single Livy session. No beta variant of this operation is documented.
