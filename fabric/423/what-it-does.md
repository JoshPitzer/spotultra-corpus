---
plane: Fabric
spotultra_id: "423"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is the Beta-release variant of listing Livy sessions for a Lakehouse. It returns a list of Livy sessions — notebook runs, Spark batches, and Jupyter sessions — associated with a specific Lakehouse, the same as the general-availability list operation, but adds server-side filtering. Callers can narrow the returned sessions by submitted date/time, ended date/time, the submitting user's ID, and session state (`NotStarted`, `InProgress`, `Cancelled`, `Failed`, `Succeeded`, or `Unknown`). The `beta` query parameter must be set to `true` on every call to reach this API.

## What it returns or changes

The response is a `LivySessions` object whose `value` field is an array of `LivySession` entries, with the same fields as the non-beta list operation: identifying and status fields (`livyId`, `livyName`, `sparkApplicationId`, `state`, `origin`, `jobType`), submission details (`submitter`, `item`, `itemName`, `itemType`, `operationName`), timing (`submittedDateTime`, `startDateTime`, `endDateTime`, `queuedDuration`, `runningDuration`, `totalDuration`), and Spark resource allocation (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, `dynamicAllocationMaxExecutors`). The list can be paged with `continuationToken`, and additionally filtered using `submittedDateTime`, `endDateTime`, `submitter.Id`, and `state` query parameters before pagination is applied.

## Who can call it and at what scope

Results are scoped to the caller's access on the specified Lakehouse, not tenant-wide: the caller must have read permissions on that particular Lakehouse. The required delegated scopes are Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The `beta=true` query parameter is required on every call. The API supports pagination through `continuationToken`. A 429 response includes a `Retry-After` header. Requesting sessions for a Lakehouse that doesn't exist fails with `SparkCoreItemNotFound`; unhandled server errors return `SparkCoreUnexpectedException`.
