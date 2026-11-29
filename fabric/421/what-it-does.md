---
plane: Fabric
spotultra_id: "421"
operation_id: LivySessions_ListLivySessions
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 421 — LivySessions_ListLivySessions

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of Livy sessions associated with a specific Lakehouse. A Livy session represents a Spark job — a notebook run, a Spark batch, or a Jupyter session — executed against that Lakehouse's Spark compute. Given a workspace ID and a Lakehouse ID, the call enumerates every Livy session tied to that item, covering sessions regardless of their current state (in progress, succeeded, failed, cancelled, not started, or unknown).

## What it returns or changes

The response is a `LivySessions` object whose `value` field is an array of `LivySession` entries, supporting pagination via `continuationToken`/`continuationUri`. Each entry includes identifying and status fields such as `livyId`, `livyName`, `sparkApplicationId`, `state`, `origin` (submitted or pending job), `jobType` (Spark session, Spark batch, or Jupyter session), `submitter`, `itemName`/`itemType`, and `operationName` (for example Notebook run). It also includes timing details (`submittedDateTime`, `startDateTime`, `endDateTime`, `queuedDuration`, `runningDuration`, `totalDuration`), retry information (`attemptNumber`, `maxNumberOfAttempts`), and Spark resource allocation (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, `dynamicAllocationMaxExecutors`).

## Who can call it and at what scope

Results are scoped to the caller's access on the specified Lakehouse, not tenant-wide: the caller must have read permissions on that particular Lakehouse. The required delegated scopes are Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The API supports pagination through the `continuationToken` query parameter and response field. A 429 response includes a `Retry-After` header. Requesting sessions for a Lakehouse that doesn't exist fails with `SparkCoreItemNotFound`; unhandled server errors return `SparkCoreUnexpectedException`. This is the standard (non-beta) list operation and does not support the date, submitter, or state filters offered by its beta counterpart.
