---
plane: Fabric
spotultra_id: "422"
operation_id: LivySessions_GetLivySession
capability: lakehouse/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: The error of a failed session is not in this reply; its driver log may hold it: fabric/931.
---

# Fabric 422 — LivySessions_GetLivySession

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, specific Livy session tied to a Lakehouse, identified by its session ID. Rather than enumerating every Spark session on the Lakehouse, it targets one already-known session — a notebook run, Spark batch, or Jupyter session — and returns its full detail.

## What it returns or changes

The response is a `LivySession` object with the same rich set of fields returned by the list operation for each entry: identifying and status fields (`livyId`, `livyName`, `sparkApplicationId`, `state`, `origin`, `jobType`), submission details (`submitter`, `item`, `itemName`, `itemType`, `operationName`), timing (`submittedDateTime`, `startDateTime`, `endDateTime`, `queuedDuration`, `runningDuration`, `totalDuration`), retry information (`attemptNumber`, `maxNumberOfAttempts`), a `cancellationReason` when applicable, and Spark resource allocation (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, `dynamicAllocationMaxExecutors`).

## Who can call it and at what scope

Results are scoped to the caller's access on the workspace containing the Lakehouse, not tenant-wide: the caller must have viewer or higher workspace role. The required delegated scopes are Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Requesting a Livy session ID that doesn't exist on the Lakehouse fails with `SparkCoreSessionNotFound`; unhandled server errors return `SparkCoreUnexpectedException`. None else stated.
