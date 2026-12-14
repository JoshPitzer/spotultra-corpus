---
plane: PowerBI
spotultra_id: "184"
operation_id: Datasets_RefreshDatasetInGroup
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 184 — Datasets_RefreshDatasetInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation starts an immediate, one-time refresh of a specific dataset that lives in a named group workspace — separate from, and independent of, whatever recurring schedule the dataset may already have configured. The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

A basic call with an empty body, or a body that sets only `notifyOption`, triggers a standard refresh. Setting any other parameter — such as `type`, `commitMode`, `objects`, or `timeout` — triggers Power BI's "enhanced refresh" instead, which processes asynchronously and supports finer control, like refreshing only specific tables or partitions.

## What it returns or changes

This is a write: it starts a new refresh operation against the workspace dataset. The optional request body (`DatasetRefreshRequest`) can set `notifyOption`, `type` (Full, ClearValues, Calculate, DataOnly, Automatic, or Defragment), `commitMode` (Transactional or PartialBatch), `maxParallelism`, `retryCount`, `objects` (specific tables/partitions), `applyRefreshPolicy`, `effectiveDate`, and `timeout`. A successful call returns 202 Accepted; when a payload beyond `notifyOption` is set, the response also includes an `x-ms-request-id` header (the new refresh's id) and a `Location` header pointing at where to check its execution details or cancel it, both scoped to the group-in-workspace endpoints. The contract declares both headers on the 202 answer, so a reply shows them whenever the service sends them. When the 202 carries both headers, the refresh is followed by PowerBI 186 (`Datasets_GetRefreshExecutionDetailsInGroup`), with the `x-ms-request-id` value as its `refreshId` and the same `groupId` and `datasetId`: a 202 from that read means the refresh is still running, `Completed` that it succeeded and `Failed` that it failed, and its answer is the result. A 202 without them, as a standard refresh gives, says only that the refresh was accepted, not how it ended, and cannot be followed: its outcome is read from the refresh history (`power-bi/183`), whose entries carry `requestId`, `status`, `startTime` and `endTime`.

## Who can call it and at what scope

The refresh is scoped to a single dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace". The caller needs the delegated scope Dataset.ReadWrite.All. This call can also be made by a service principal profile.

## Limitations

On Shared capacity: a maximum of eight refresh requests per day (including scheduled ones); only `notifyOption` may be set in the request body; enhanced refresh is not supported. For enhanced refresh: `notifyOption` must be excluded, and at least one other parameter is required. On Premium capacity: daily requests are limited only by available capacity resources; overloaded capacity throttles refreshes, and a refresh fails if throttled for more than 1 hour.

An enhanced refresh that ends in `Cancelled` completes unsuccessfully. Track the exact job returned by the start; a terminal cancellation does not mean work is still running and must not cause the refresh POST to be repeated.
