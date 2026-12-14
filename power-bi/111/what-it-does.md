---
plane: PowerBI
spotultra_id: "111"
operation_id: Datasets_RefreshDataset
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 111 — Datasets_RefreshDataset

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/refreshes` — PowerBI plane, `api.powerbi.com`.

## What it does

Starts a refresh of the accessible semantic model identified by dataset ID. The request has no workspace parameter. Although the source describes My Workspace, independent live POST verification also started enhanced refreshes on a model whose named-workspace ownership was confirmed separately. The caller still needs the required permissions and access; arbitrary cross-workspace access is not established.

## What it returns or changes

This is a write: it starts a new refresh operation against the dataset. The optional request body (`DatasetRefreshRequest`) can set `notifyOption` (mail notification behavior), `type` (the kind of processing — Full, ClearValues, Calculate, DataOnly, Automatic, or Defragment), `commitMode` (Transactional or PartialBatch), `maxParallelism`, `retryCount`, `objects` (specific tables/partitions to refresh), `applyRefreshPolicy`, `effectiveDate`, and `timeout`. A successful call returns 202 Accepted; when a payload beyond `notifyOption` is set, the response also includes an `x-ms-request-id` header (the new refresh's id) and a `Location` header pointing at where to check its execution details or cancel it. The contract declares both headers on the 202 answer, so a reply shows them whenever the service sends them. When the 202 carries both headers, the refresh is followed by PowerBI 113 (`Datasets_GetRefreshExecutionDetails`), with the `x-ms-request-id` value as its `refreshId` and the same `datasetId`: a 202 from that read means the refresh is still running, `Completed` that it succeeded and `Failed` that it failed, and its answer is the result. A 202 without them, as a standard refresh gives, says only that the refresh was accepted, not how it ended, and cannot be followed: its outcome is read from the refresh history (`power-bi/110`), whose entries carry `requestId`, `status`, `startTime` and `endTime`.

## Who can call it and at what scope

Requires `Dataset.ReadWrite.All` and access to refresh the target model. Independent live verification accepted the caller's disposable model in a named workspace. Use PowerBI 184 when the request should name the workspace explicitly. Workspace capacity, refresh mode, and permission requirements still apply.

## Limitations

On Shared capacity: a maximum of eight refresh requests per day (including scheduled ones); only `notifyOption` may be set in the request body; enhanced refresh is not supported. For enhanced refresh: `notifyOption` must be excluded, and at least one other parameter is required. On Premium capacity: daily requests are limited only by available capacity resources; overloaded capacity throttles refreshes, and a refresh fails if throttled for more than 1 hour. Total refresh duration including retries cannot exceed 24 hours.

An enhanced refresh that ends in `Cancelled` completes unsuccessfully. Track the exact job returned by the start; a terminal cancellation does not mean work is still running and must not cause the refresh POST to be repeated.
