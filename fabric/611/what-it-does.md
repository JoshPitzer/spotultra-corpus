---
plane: Fabric
spotultra_id: "611"
operation_id: LivySessions_ListLivySessions
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 611 — LivySessions_ListLivySessions

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Livy sessions belonging to one specific Spark Job Definition item, identified by `workspaceId` and `sparkJobDefinitionId`. A Livy session here represents a single run of that Spark job definition — each entry in the returned list corresponds to one execution attempt of that particular item, not sessions from any other item in the workspace.

The operation supports pagination through a `continuationToken`, so a Spark job definition with a long run history can be retrieved a page at a time.

## What it returns or changes

The response is a `LivySessions` object containing a `value` array of `LivySession` entries. Each entry describes one run: its `livyId`, `sparkApplicationId`, `state`, `origin`, `attemptNumber` and `maxNumberOfAttempts`, `submitter`, the `item`/`itemType`/`itemName` it ran against, `jobType`, timing fields (`submittedDateTime`, `startDateTime`, `endDateTime`, queued/running/total durations), `capacityId`, `operationName`, `runtimeVersion`, and compute sizing details such as `driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, and dynamic allocation settings. When more results remain, a `continuationToken` is included for retrieving the next page. This is a read operation: it does not change any tenant state.

## Who can call it and at what scope

Results are scoped to the single Spark Job Definition item identified in the request, not to the whole workspace or tenant. The caller must have read permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.Read.All, SparkJobDefinition.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination via a `continuationToken`. This stable version accepts only that continuation parameter — it does not support filtering by date range, state, or submitter (that filtering is available on the beta variant of this operation). No rate limit, preview flag, or plan restriction is stated for this operation.
