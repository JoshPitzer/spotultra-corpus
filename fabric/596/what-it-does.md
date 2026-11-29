---
plane: Fabric
spotultra_id: "596"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/spark/livySessions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is the beta version of listing Livy sessions across an entire workspace. It returns the same workspace-wide session listing as its stable sibling, but adds four optional filter query parameters the stable version does not document: `submittedDateTime` and `endDateTime` (to narrow results to a submission or end time window, in UTC), `submitter.Id` (to filter to sessions submitted by a specific user), and `state` (to filter by session state — `NotStarted`, `InProgress`, `Cancelled`, `Failed`, `Succeeded`, or `Unknown`).

Calling it requires the `beta` query parameter to be set to `true`. It is explicitly a Beta release, provided for evaluation and development purposes only and not recommended for production use.

## What it returns or changes

The response is a `LivySessions` object with a `value` array of `LivySession` records — the same shape as the stable version — plus `continuationToken` and `continuationUri` for paging. Each `LivySession` includes fields such as `livyId`, `livyName`, `state`, `item`, `itemName`, `itemType`, `jobType`, `submitter`, `sparkApplicationId`, `capacityId`, timing fields, and Spark-compute settings (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `isDynamicAllocationEnabled`, `dynamicAllocationMaxExecutors`) shown on the documented sample session.

## Who can call it and at what scope

Results are scoped to the entire workspace named in the path, not to a single item within it. The caller must have viewer or higher workspace role, with required delegated scopes of Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release, provided for evaluation and development purposes only and not recommended for production use. This API supports pagination. The common error `UnknownError` indicates an error occurred. A 429 response includes a `Retry-After` header.
